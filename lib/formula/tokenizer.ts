import { FormulaError, type Ref } from "./types";
import { parseCellText } from "./refs";

export type Token =
  | { type: "num"; value: number }
  | { type: "str"; value: string }
  | { type: "ident"; value: string }
  | { type: "cell"; ref: Ref }
  | { type: "op"; value: string }; // + - * / ^ % & = <> < > <= >= ( ) , :

const isDigit = (c: string) => c >= "0" && c <= "9";
const isIdentChar = (c: string) => /[A-Za-z0-9_.$]/.test(c);
const isIdentStart = (c: string) => /[A-Za-z_$]/.test(c);

/** Tokenize a formula body (the text after "="). Throws FormulaError on bad input. */
export function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < src.length) {
    const c = src[i];

    if (c === " " || c === "\t" || c === "\n" || c === "\r") {
      i++;
      continue;
    }

    // Number literal: 12, 3.5, .5
    if (isDigit(c) || (c === "." && isDigit(src[i + 1] ?? ""))) {
      let j = i;
      while (j < src.length && isDigit(src[j])) j++;
      if (src[j] === ".") {
        j++;
        while (j < src.length && isDigit(src[j])) j++;
      }
      tokens.push({ type: "num", value: parseFloat(src.slice(i, j)) });
      i = j;
      continue;
    }

    // String literal: "..." with "" as escaped quote
    if (c === '"') {
      let j = i + 1;
      let out = "";
      let closed = false;
      while (j < src.length) {
        if (src[j] === '"') {
          if (src[j + 1] === '"') {
            out += '"';
            j += 2;
          } else {
            closed = true;
            j++;
            break;
          }
        } else {
          out += src[j];
          j++;
        }
      }
      if (!closed) throw new FormulaError("#ERROR!", "Unterminated string");
      tokens.push({ type: "str", value: out });
      i = j;
      continue;
    }

    // Identifier or cell reference chunk
    if (isIdentStart(c)) {
      let j = i;
      while (j < src.length && isIdentChar(src[j])) j++;
      const chunk = src.slice(i, j);
      const ref = parseCellText(chunk);
      if (ref) {
        tokens.push({ type: "cell", ref });
      } else {
        tokens.push({ type: "ident", value: chunk });
      }
      i = j;
      continue;
    }

    // Multi-char comparison operators
    if (c === "<") {
      if (src[i + 1] === "=") {
        tokens.push({ type: "op", value: "<=" });
        i += 2;
      } else if (src[i + 1] === ">") {
        tokens.push({ type: "op", value: "<>" });
        i += 2;
      } else {
        tokens.push({ type: "op", value: "<" });
        i++;
      }
      continue;
    }
    if (c === ">") {
      if (src[i + 1] === "=") {
        tokens.push({ type: "op", value: ">=" });
        i += 2;
      } else {
        tokens.push({ type: "op", value: ">" });
        i++;
      }
      continue;
    }

    if ("+-*/^%&=(),:".includes(c)) {
      tokens.push({ type: "op", value: c });
      i++;
      continue;
    }

    // Semicolon as argument separator (common in some locales)
    if (c === ";") {
      tokens.push({ type: "op", value: "," });
      i++;
      continue;
    }

    throw new FormulaError("#ERROR!", `Unexpected character "${c}"`);
  }

  return tokens;
}
