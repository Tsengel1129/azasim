import {
  FormulaError,
  isErr,
  type AstNode,
  type CellValue,
  type Ref,
  type Scalar,
} from "./types";

export type EvalContext = {
  /** Computed value of another cell. May throw FormulaError (e.g. #CIRC!, #REF!). */
  getCell(ref: Ref): CellValue;
};

/** Parse a number the way cell input does: allows thousands separators and spaces. */
export function parseNumericText(text: string): number | null {
  const cleaned = text.trim().replace(/[\s,]/g, "");
  if (cleaned === "" || !/^-?(\d+\.?\d*|\.\d+)$/.test(cleaned)) return null;
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : null;
}

function unwrap(v: CellValue): Scalar | null {
  if (isErr(v)) throw new FormulaError(v.error);
  return v;
}

/** Strict numeric coercion for scalar operands. Empty -> 0, bool -> 1/0, numeric text ok. */
function toNumber(v: CellValue): number {
  const val = unwrap(v);
  if (val === null) return 0;
  if (typeof val === "number") return val;
  if (typeof val === "boolean") return val ? 1 : 0;
  const n = parseNumericText(val);
  if (n === null) throw new FormulaError("#VALUE!", `Not a number: "${val}"`);
  return n;
}

function toBool(v: CellValue): boolean {
  const val = unwrap(v);
  if (val === null) return false;
  if (typeof val === "boolean") return val;
  if (typeof val === "number") return val !== 0;
  const t = val.trim().toUpperCase();
  if (t === "TRUE") return true;
  if (t === "FALSE") return false;
  throw new FormulaError("#VALUE!", `Not a boolean: "${val}"`);
}

export function valueToText(v: CellValue): string {
  const val = unwrap(v);
  if (val === null) return "";
  if (typeof val === "boolean") return val ? "TRUE" : "FALSE";
  if (typeof val === "number") return formatNumberGeneral(val);
  return val;
}

/** Plain number rendering with float noise removed (0.30000000000000004 -> "0.3"). */
export function formatNumberGeneral(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(Number(n.toPrecision(12)));
}

function iterRange(start: Ref, end: Ref): Ref[] {
  const c1 = Math.min(start.col, end.col);
  const c2 = Math.max(start.col, end.col);
  const r1 = Math.min(start.row, end.row);
  const r2 = Math.max(start.row, end.row);
  const out: Ref[] = [];
  for (let r = r1; r <= r2; r++) {
    for (let c = c1; c <= c2; c++) {
      out.push({ col: c, row: r });
    }
  }
  return out;
}

/**
 * Collect the values an argument contributes to an aggregate function.
 * A range yields every cell value; a scalar expression yields one value.
 */
function argValues(node: AstNode, ctx: EvalContext): CellValue[] {
  if (node.type === "range") {
    return iterRange(node.start, node.end).map((ref) => ctx.getCell(ref));
  }
  return [evaluate(node, ctx)];
}

/**
 * Numbers contributed by an argument for SUM/AVERAGE/MIN/MAX.
 * Range cells: only actual numbers count (text/bool/empty skipped, Excel-style).
 * Direct scalar args: strictly coerced (SUM("5",5) = 10).
 */
function argNumbers(node: AstNode, ctx: EvalContext): number[] {
  if (node.type === "range") {
    const out: number[] = [];
    for (const v of argValues(node, ctx)) {
      const val = unwrap(v);
      if (typeof val === "number") out.push(val);
    }
    return out;
  }
  return [toNumber(evaluate(node, ctx))];
}

type FuncImpl = (args: AstNode[], ctx: EvalContext) => CellValue;

function requireArgs(args: AstNode[], min: number, max: number) {
  if (args.length < min || args.length > max) {
    throw new FormulaError("#VALUE!", "Wrong number of arguments");
  }
}

const FUNCTIONS: Record<string, FuncImpl> = {
  SUM: (args, ctx) => {
    let sum = 0;
    for (const a of args) for (const n of argNumbers(a, ctx)) sum += n;
    return sum;
  },
  AVERAGE: (args, ctx) => {
    let sum = 0;
    let count = 0;
    for (const a of args) {
      for (const n of argNumbers(a, ctx)) {
        sum += n;
        count++;
      }
    }
    if (count === 0) throw new FormulaError("#DIV/0!");
    return sum / count;
  },
  MIN: (args, ctx) => {
    let min = Infinity;
    let seen = false;
    for (const a of args) {
      for (const n of argNumbers(a, ctx)) {
        min = Math.min(min, n);
        seen = true;
      }
    }
    return seen ? min : 0;
  },
  MAX: (args, ctx) => {
    let max = -Infinity;
    let seen = false;
    for (const a of args) {
      for (const n of argNumbers(a, ctx)) {
        max = Math.max(max, n);
        seen = true;
      }
    }
    return seen ? max : 0;
  },
  COUNT: (args, ctx) => {
    let count = 0;
    for (const a of args) {
      for (const v of argValues(a, ctx)) {
        const val = unwrap(v);
        if (typeof val === "number") {
          count++;
        } else if (
          a.type !== "range" &&
          typeof val === "string" &&
          parseNumericText(val) !== null
        ) {
          count++; // direct numeric-text argument
        }
      }
    }
    return count;
  },
  ROUND: (args, ctx) => {
    requireArgs(args, 1, 2);
    const n = toNumber(evaluate(args[0], ctx));
    const digits = args.length > 1 ? toNumber(evaluate(args[1], ctx)) : 0;
    const f = Math.pow(10, Math.trunc(digits));
    // Half away from zero, like Excel
    return (Math.sign(n) * Math.round(Math.abs(n) * f)) / f;
  },
  ABS: (args, ctx) => {
    requireArgs(args, 1, 1);
    return Math.abs(toNumber(evaluate(args[0], ctx)));
  },
  IF: (args, ctx) => {
    requireArgs(args, 2, 3);
    const cond = toBool(evaluate(args[0], ctx));
    if (cond) return evaluate(args[1], ctx);
    return args.length > 2 ? evaluate(args[2], ctx) : false;
  },
  AND: (args, ctx) => {
    let seen = false;
    for (const a of args) {
      for (const v of argValues(a, ctx)) {
        const val = unwrap(v);
        if (a.type === "range" && (typeof val === "string" || val === null)) {
          continue; // text/empty cells in ranges are ignored
        }
        seen = true;
        if (!toBool(val)) return false;
      }
    }
    if (!seen) throw new FormulaError("#VALUE!");
    return true;
  },
  OR: (args, ctx) => {
    let seen = false;
    for (const a of args) {
      for (const v of argValues(a, ctx)) {
        const val = unwrap(v);
        if (a.type === "range" && (typeof val === "string" || val === null)) {
          continue;
        }
        seen = true;
        if (toBool(val)) return true;
      }
    }
    if (!seen) throw new FormulaError("#VALUE!");
    return false;
  },
};

function compare(l: CellValue, r: CellValue): number {
  const lv = unwrap(l);
  const rv = unwrap(r);
  const ln = typeof lv === "number" ? lv : lv === null ? 0 : null;
  const rn = typeof rv === "number" ? rv : rv === null ? 0 : null;
  if (ln !== null && rn !== null) {
    return ln === rn ? 0 : ln < rn ? -1 : 1;
  }
  const ls = valueToText(lv).toLowerCase();
  const rs = valueToText(rv).toLowerCase();
  return ls === rs ? 0 : ls < rs ? -1 : 1;
}

export function evaluate(node: AstNode, ctx: EvalContext): CellValue {
  switch (node.type) {
    case "num":
      return node.value;
    case "str":
      return node.value;
    case "bool":
      return node.value;
    case "ref":
      return unwrap(ctx.getCell(node.ref));
    case "range":
      // A bare range outside a function argument is not a scalar
      throw new FormulaError("#VALUE!", "Range used as a value");
    case "un": {
      const v = toNumber(evaluate(node.operand, ctx));
      return node.op === "-" ? -v : v;
    }
    case "pct":
      return toNumber(evaluate(node.operand, ctx)) / 100;
    case "bin": {
      switch (node.op) {
        case "+":
          return toNumber(evaluate(node.left, ctx)) + toNumber(evaluate(node.right, ctx));
        case "-":
          return toNumber(evaluate(node.left, ctx)) - toNumber(evaluate(node.right, ctx));
        case "*":
          return toNumber(evaluate(node.left, ctx)) * toNumber(evaluate(node.right, ctx));
        case "/": {
          const denom = toNumber(evaluate(node.right, ctx));
          if (denom === 0) throw new FormulaError("#DIV/0!");
          return toNumber(evaluate(node.left, ctx)) / denom;
        }
        case "^": {
          const result = Math.pow(
            toNumber(evaluate(node.left, ctx)),
            toNumber(evaluate(node.right, ctx))
          );
          if (!Number.isFinite(result)) throw new FormulaError("#VALUE!");
          return result;
        }
        case "&":
          return valueToText(evaluate(node.left, ctx)) + valueToText(evaluate(node.right, ctx));
        case "=":
          return compare(evaluate(node.left, ctx), evaluate(node.right, ctx)) === 0;
        case "<>":
          return compare(evaluate(node.left, ctx), evaluate(node.right, ctx)) !== 0;
        case "<":
          return compare(evaluate(node.left, ctx), evaluate(node.right, ctx)) < 0;
        case ">":
          return compare(evaluate(node.left, ctx), evaluate(node.right, ctx)) > 0;
        case "<=":
          return compare(evaluate(node.left, ctx), evaluate(node.right, ctx)) <= 0;
        case ">=":
          return compare(evaluate(node.left, ctx), evaluate(node.right, ctx)) >= 0;
      }
      break;
    }
    case "func": {
      const impl = FUNCTIONS[node.name];
      if (!impl) throw new FormulaError("#NAME?", `Unknown function ${node.name}`);
      return impl(node.args, ctx);
    }
  }
  throw new FormulaError("#ERROR!");
}

export type { Scalar };
