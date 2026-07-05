import type { Ref } from "./types";

/** 0 -> "A", 25 -> "Z", 26 -> "AA" */
export function colToLetter(col: number): string {
  let s = "";
  let n = col;
  while (n >= 0) {
    s = String.fromCharCode((n % 26) + 65) + s;
    n = Math.floor(n / 26) - 1;
  }
  return s;
}

/** "A" -> 0, "Z" -> 25, "AA" -> 26 */
export function letterToCol(letters: string): number {
  let n = 0;
  for (const ch of letters.toUpperCase()) {
    n = n * 26 + (ch.charCodeAt(0) - 64);
  }
  return n - 1;
}

/** Canonical key for a cell, e.g. {col:1,row:11} -> "B12" */
export function refToKey(ref: Ref): string {
  return colToLetter(ref.col) + String(ref.row + 1);
}

export function keyOf(col: number, row: number): string {
  return colToLetter(col) + String(row + 1);
}

const CELL_RE = /^\$?([A-Za-z]{1,3})\$?([0-9]{1,7})$/;

/** Parse an A1-style reference (with optional $), or null if not one. */
export function parseCellText(text: string): Ref | null {
  const m = CELL_RE.exec(text);
  if (!m) return null;
  return { col: letterToCol(m[1]), row: parseInt(m[2], 10) - 1 };
}
