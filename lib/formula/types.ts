// Core types for the AZA Sim formula engine.
// The engine is UI-framework-free so it can be unit-tested in isolation.

export type ErrorCode =
  | "#DIV/0!"
  | "#NAME?"
  | "#VALUE!"
  | "#REF!"
  | "#CIRC!"
  | "#ERROR!";

export class FormulaError extends Error {
  constructor(public code: ErrorCode, message?: string) {
    super(message ?? code);
    this.name = "FormulaError";
  }
}

export type Scalar = number | string | boolean;
export type ErrorValue = { error: ErrorCode };
/** Computed value of a cell. `null` = empty. */
export type CellValue = Scalar | ErrorValue | null;

export function isErr(v: CellValue): v is ErrorValue {
  return typeof v === "object" && v !== null && "error" in v;
}

/** Zero-indexed cell coordinate. */
export type Ref = { col: number; row: number };

export type BinOp =
  | "+"
  | "-"
  | "*"
  | "/"
  | "^"
  | "&"
  | "="
  | "<>"
  | "<"
  | ">"
  | "<="
  | ">=";

export type AstNode =
  | { type: "num"; value: number }
  | { type: "str"; value: string }
  | { type: "bool"; value: boolean }
  | { type: "ref"; ref: Ref }
  | { type: "range"; start: Ref; end: Ref }
  | { type: "func"; name: string; args: AstNode[] }
  | { type: "bin"; op: BinOp; left: AstNode; right: AstNode }
  | { type: "un"; op: "-" | "+"; operand: AstNode }
  | { type: "pct"; operand: AstNode };

export type CellFormat =
  | "general"
  | "thousands"
  | "currency"
  | "percent"
  | "decimal2";
