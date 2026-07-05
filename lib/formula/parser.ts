import { FormulaError, type AstNode, type BinOp } from "./types";
import { tokenize, type Token } from "./tokenizer";

// Recursive-descent parser. Precedence (low → high):
//   comparison (= <> < > <= >=)  <  concat (&)  <  add (+ -)  <  mul (* /)
//   <  unary (- +)  <  power (^, right-assoc)  <  postfix (%)  <  primary

class Parser {
  private pos = 0;
  constructor(private tokens: Token[]) {}

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private isOp(value: string): boolean {
    const t = this.peek();
    return !!t && t.type === "op" && t.value === value;
  }

  private takeOp(value: string): boolean {
    if (this.isOp(value)) {
      this.pos++;
      return true;
    }
    return false;
  }

  private expectOp(value: string) {
    if (!this.takeOp(value)) {
      throw new FormulaError("#ERROR!", `Expected "${value}"`);
    }
  }

  parse(): AstNode {
    const node = this.comparison();
    if (this.pos < this.tokens.length) {
      throw new FormulaError("#ERROR!", "Unexpected trailing input");
    }
    return node;
  }

  private comparison(): AstNode {
    let left = this.concat();
    for (;;) {
      const t = this.peek();
      if (
        t &&
        t.type === "op" &&
        ["=", "<>", "<", ">", "<=", ">="].includes(t.value)
      ) {
        this.pos++;
        const right = this.concat();
        left = { type: "bin", op: t.value as BinOp, left, right };
      } else {
        return left;
      }
    }
  }

  private concat(): AstNode {
    let left = this.additive();
    while (this.takeOp("&")) {
      const right = this.additive();
      left = { type: "bin", op: "&", left, right };
    }
    return left;
  }

  private additive(): AstNode {
    let left = this.multiplicative();
    for (;;) {
      if (this.takeOp("+")) {
        left = { type: "bin", op: "+", left, right: this.multiplicative() };
      } else if (this.takeOp("-")) {
        left = { type: "bin", op: "-", left, right: this.multiplicative() };
      } else {
        return left;
      }
    }
  }

  private multiplicative(): AstNode {
    let left = this.unary();
    for (;;) {
      if (this.takeOp("*")) {
        left = { type: "bin", op: "*", left, right: this.unary() };
      } else if (this.takeOp("/")) {
        left = { type: "bin", op: "/", left, right: this.unary() };
      } else {
        return left;
      }
    }
  }

  private unary(): AstNode {
    if (this.takeOp("-")) {
      return { type: "un", op: "-", operand: this.unary() };
    }
    if (this.takeOp("+")) {
      return { type: "un", op: "+", operand: this.unary() };
    }
    return this.power();
  }

  private power(): AstNode {
    const base = this.postfix();
    if (this.takeOp("^")) {
      // right-associative; exponent may itself be unary (2^-1)
      const exp = this.unary();
      return { type: "bin", op: "^", left: base, right: exp };
    }
    return base;
  }

  private postfix(): AstNode {
    let node = this.primary();
    while (this.takeOp("%")) {
      node = { type: "pct", operand: node };
    }
    return node;
  }

  private primary(): AstNode {
    const t = this.peek();
    if (!t) throw new FormulaError("#ERROR!", "Unexpected end of formula");

    if (t.type === "num") {
      this.pos++;
      return { type: "num", value: t.value };
    }
    if (t.type === "str") {
      this.pos++;
      return { type: "str", value: t.value };
    }
    if (t.type === "cell") {
      this.pos++;
      if (this.takeOp(":")) {
        const end = this.peek();
        if (!end || end.type !== "cell") {
          throw new FormulaError("#ERROR!", "Expected cell after ':'");
        }
        this.pos++;
        return { type: "range", start: t.ref, end: end.ref };
      }
      return { type: "ref", ref: t.ref };
    }
    if (t.type === "ident") {
      this.pos++;
      const upper = t.value.toUpperCase();
      if (this.takeOp("(")) {
        const args: AstNode[] = [];
        if (!this.isOp(")")) {
          do {
            args.push(this.comparison());
          } while (this.takeOp(","));
        }
        this.expectOp(")");
        return { type: "func", name: upper, args };
      }
      if (upper === "TRUE") return { type: "bool", value: true };
      if (upper === "FALSE") return { type: "bool", value: false };
      // Bare identifier: unknown name
      throw new FormulaError("#NAME?", `Unknown name "${t.value}"`);
    }
    if (t.type === "op" && t.value === "(") {
      this.pos++;
      const inner = this.comparison();
      this.expectOp(")");
      return inner;
    }
    throw new FormulaError("#ERROR!", "Unexpected token");
  }
}

/** Parse the body of a formula (text after "="). Throws FormulaError. */
export function parseFormula(src: string): AstNode {
  const tokens = tokenize(src);
  if (tokens.length === 0) {
    throw new FormulaError("#ERROR!", "Empty formula");
  }
  return new Parser(tokens).parse();
}
