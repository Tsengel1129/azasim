import {
  FormulaError,
  isErr,
  type AstNode,
  type CellValue,
  type ErrorCode,
  type Ref,
  type Scalar,
} from "./types";
import { parseFormula } from "./parser";
import { evaluate, parseNumericText, type EvalContext } from "./evaluator";
import { refToKey } from "./refs";

type CellDef =
  | { kind: "empty" }
  | { kind: "literal"; value: Scalar }
  | { kind: "formula"; ast: AstNode }
  | { kind: "parse-error"; code: ErrorCode };

/**
 * A single sheet's calculation engine: raw contents, parsed formulas,
 * a dependency graph, and dependency-aware recalculation with cycle
 * detection (#CIRC!).
 */
export class SheetEngine {
  private raws = new Map<string, string>();
  private defs = new Map<string, CellDef>();
  private values = new Map<string, CellValue>();
  /** key -> keys this cell's formula references */
  private deps = new Map<string, Set<string>>();
  /** key -> keys whose formulas reference this cell */
  private rdeps = new Map<string, Set<string>>();
  private computing = new Set<string>();

  constructor(public readonly cols = 26, public readonly rows = 100) {}

  getRaw(key: string): string {
    return this.raws.get(key) ?? "";
  }

  getValue(key: string): CellValue {
    if (this.values.has(key)) return this.values.get(key)!;
    return this.evalCell(key);
  }

  /** All non-empty cell keys. */
  usedKeys(): string[] {
    return [...this.raws.keys()];
  }

  /**
   * Set one cell's raw content. Returns the set of keys whose computed
   * values may have changed (the cell + all transitive dependents).
   */
  setCell(key: string, raw: string): Set<string> {
    this.defineCell(key, raw);
    const dirty = this.collectDirty(key);
    for (const k of dirty) this.values.delete(k);
    for (const k of dirty) this.evalCell(k);
    return dirty;
  }

  /** Bulk-load cells (e.g. template seed), then compute everything once. */
  setCells(entries: Iterable<readonly [string, string]>): void {
    for (const [key, raw] of entries) this.defineCell(key, raw);
    this.values.clear();
    for (const key of this.defs.keys()) this.evalCell(key);
  }

  clear(): void {
    this.raws.clear();
    this.defs.clear();
    this.values.clear();
    this.deps.clear();
    this.rdeps.clear();
    this.computing.clear();
  }

  // ---- internals ----

  private defineCell(key: string, raw: string) {
    // Remove old dependency edges
    const oldDeps = this.deps.get(key);
    if (oldDeps) {
      for (const d of oldDeps) this.rdeps.get(d)?.delete(key);
      this.deps.delete(key);
    }

    if (raw === "") {
      this.raws.delete(key);
      this.defs.delete(key);
      return;
    }
    this.raws.set(key, raw);

    if (raw.startsWith("=")) {
      try {
        const ast = parseFormula(raw.slice(1));
        this.defs.set(key, { kind: "formula", ast });
        const newDeps = new Set<string>();
        this.collectRefs(ast, newDeps);
        this.deps.set(key, newDeps);
        for (const d of newDeps) {
          let set = this.rdeps.get(d);
          if (!set) this.rdeps.set(d, (set = new Set()));
          set.add(key);
        }
      } catch (e) {
        this.defs.set(key, {
          kind: "parse-error",
          code: e instanceof FormulaError ? e.code : "#ERROR!",
        });
      }
      return;
    }

    const num = parseNumericText(raw);
    this.defs.set(
      key,
      num !== null ? { kind: "literal", value: num } : { kind: "literal", value: raw }
    );
  }

  private collectRefs(node: AstNode, out: Set<string>) {
    switch (node.type) {
      case "ref":
        if (this.inBounds(node.ref)) out.add(refToKey(node.ref));
        break;
      case "range": {
        const c1 = Math.max(0, Math.min(node.start.col, node.end.col));
        const c2 = Math.min(this.cols - 1, Math.max(node.start.col, node.end.col));
        const r1 = Math.max(0, Math.min(node.start.row, node.end.row));
        const r2 = Math.min(this.rows - 1, Math.max(node.start.row, node.end.row));
        for (let r = r1; r <= r2; r++) {
          for (let c = c1; c <= c2; c++) {
            out.add(refToKey({ col: c, row: r }));
          }
        }
        break;
      }
      case "func":
        for (const a of node.args) this.collectRefs(a, out);
        break;
      case "bin":
        this.collectRefs(node.left, out);
        this.collectRefs(node.right, out);
        break;
      case "un":
      case "pct":
        this.collectRefs(node.operand, out);
        break;
      default:
        break;
    }
  }

  private inBounds(ref: Ref): boolean {
    return ref.col >= 0 && ref.row >= 0 && ref.col < this.cols && ref.row < this.rows;
  }

  /** The edited cell plus every transitive dependent. */
  private collectDirty(start: string): Set<string> {
    const dirty = new Set<string>([start]);
    const queue = [start];
    while (queue.length) {
      const k = queue.pop()!;
      const dependents = this.rdeps.get(k);
      if (!dependents) continue;
      for (const d of dependents) {
        if (!dirty.has(d)) {
          dirty.add(d);
          queue.push(d);
        }
      }
    }
    return dirty;
  }

  private evalCell(key: string): CellValue {
    if (this.values.has(key)) return this.values.get(key)!;
    if (this.computing.has(key)) {
      // Re-entered while still computing: circular reference
      throw new FormulaError("#CIRC!");
    }

    const def = this.defs.get(key);
    let value: CellValue;

    if (!def || def.kind === "empty") {
      value = null;
    } else if (def.kind === "literal") {
      value = def.value;
    } else if (def.kind === "parse-error") {
      value = { error: def.code };
    } else {
      this.computing.add(key);
      const ctx: EvalContext = {
        getCell: (ref: Ref): CellValue => {
          if (!this.inBounds(ref)) throw new FormulaError("#REF!");
          return this.evalCell(refToKey(ref));
        },
      };
      try {
        value = evaluate(def.ast, ctx);
      } catch (e) {
        value = { error: e instanceof FormulaError ? e.code : "#ERROR!" };
      } finally {
        this.computing.delete(key);
      }
    }

    this.values.set(key, value);
    return value;
  }
}

export { isErr };
export type { CellValue };
