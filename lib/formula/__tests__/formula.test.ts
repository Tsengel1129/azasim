import { describe, expect, it } from "vitest";
import { SheetEngine } from "../engine";
import { formatValue } from "../format";
import { colToLetter, letterToCol, parseCellText } from "../refs";

function make(cells: Record<string, string> = {}): SheetEngine {
  const e = new SheetEngine();
  e.setCells(Object.entries(cells));
  return e;
}

describe("refs", () => {
  it("converts columns", () => {
    expect(colToLetter(0)).toBe("A");
    expect(colToLetter(25)).toBe("Z");
    expect(colToLetter(26)).toBe("AA");
    expect(letterToCol("A")).toBe(0);
    expect(letterToCol("Z")).toBe(25);
    expect(letterToCol("AA")).toBe(26);
  });
  it("parses A1 text with optional $", () => {
    expect(parseCellText("B12")).toEqual({ col: 1, row: 11 });
    expect(parseCellText("$B$12")).toEqual({ col: 1, row: 11 });
    expect(parseCellText("SUM")).toBeNull();
    expect(parseCellText("B")).toBeNull();
  });
});

describe("literals", () => {
  it("parses numbers with thousands separators on input", () => {
    const e = make({ A1: "1,234,567.89", A2: " 42 " });
    expect(e.getValue("A1")).toBe(1234567.89);
    expect(e.getValue("A2")).toBe(42);
  });
  it("keeps non-numeric text as text", () => {
    const e = make({ A1: "Нийт дүн" });
    expect(e.getValue("A1")).toBe("Нийт дүн");
  });
});

describe("operators", () => {
  it("respects precedence and parentheses", () => {
    const e = make({
      A1: "=2+3*4",
      A2: "=(2+3)*4",
      A3: "=2^3^2",
      A4: "=-2^2",
      A5: "=10%",
      A6: "=200*10%",
      A7: '="Дүн: "&5*2',
    });
    expect(e.getValue("A1")).toBe(14);
    expect(e.getValue("A2")).toBe(20);
    expect(e.getValue("A3")).toBe(512); // right-associative
    expect(e.getValue("A4")).toBe(-4); // unary applies to 2^2
    expect(e.getValue("A5")).toBe(0.1);
    expect(e.getValue("A6")).toBe(20);
    expect(e.getValue("A7")).toBe("Дүн: 10");
  });
  it("compares values", () => {
    const e = make({
      A1: "=1<2",
      A2: "=2<>2",
      A3: '="abc"="ABC"',
      A4: "=3>=3",
    });
    expect(e.getValue("A1")).toBe(true);
    expect(e.getValue("A2")).toBe(false);
    expect(e.getValue("A3")).toBe(true);
    expect(e.getValue("A4")).toBe(true);
  });
});

describe("functions", () => {
  it("SUM over ranges skips text and empties", () => {
    const e = make({
      A1: "10",
      A2: "тайлбар",
      A3: "20",
      B1: "=SUM(A1:A4)",
      B2: "=sum(A1,A3,5)", // case-insensitive
    });
    expect(e.getValue("B1")).toBe(30);
    expect(e.getValue("B2")).toBe(35);
  });
  it("AVERAGE, MIN, MAX, COUNT", () => {
    const e = make({
      A1: "2",
      A2: "4",
      A3: "6",
      A4: "текст",
      B1: "=AVERAGE(A1:A4)",
      B2: "=MIN(A1:A4)",
      B3: "=MAX(A1:A4)",
      B4: "=COUNT(A1:A4)",
    });
    expect(e.getValue("B1")).toBe(4);
    expect(e.getValue("B2")).toBe(2);
    expect(e.getValue("B3")).toBe(6);
    expect(e.getValue("B4")).toBe(3);
  });
  it("ROUND half away from zero, ABS", () => {
    const e = make({
      A1: "=ROUND(2.5)",
      A2: "=ROUND(-2.5)",
      A3: "=ROUND(3.14159, 2)",
      A4: "=ABS(-7)",
    });
    expect(e.getValue("A1")).toBe(3);
    expect(e.getValue("A2")).toBe(-3);
    expect(e.getValue("A3")).toBe(3.14);
    expect(e.getValue("A4")).toBe(7);
  });
  it("IF / AND / OR", () => {
    const e = make({
      A1: "5",
      B1: '=IF(A1>3, "их", "бага")',
      B2: "=IF(A1<3, 1)",
      B3: "=AND(A1>0, A1<10)",
      B4: "=OR(A1>10, FALSE)",
    });
    expect(e.getValue("B1")).toBe("их");
    expect(e.getValue("B2")).toBe(false);
    expect(e.getValue("B3")).toBe(true);
    expect(e.getValue("B4")).toBe(false);
  });
  it("IF only propagates errors from the taken branch", () => {
    const e = make({ A1: "=IF(TRUE, 1, 1/0)" });
    expect(e.getValue("A1")).toBe(1);
  });
});

describe("errors", () => {
  it("#DIV/0!", () => {
    const e = make({ A1: "=1/0" });
    expect(e.getValue("A1")).toEqual({ error: "#DIV/0!" });
  });
  it("#NAME? for unknown functions", () => {
    const e = make({ A1: "=FOO(1)" });
    expect(e.getValue("A1")).toEqual({ error: "#NAME?" });
  });
  it("#VALUE! for non-numeric arithmetic", () => {
    const e = make({ A1: "текст", A2: "=A1+1" });
    expect(e.getValue("A2")).toEqual({ error: "#VALUE!" });
  });
  it("#REF! for out-of-grid references", () => {
    const e = make({ A1: "=ZZ999" });
    expect(e.getValue("A1")).toEqual({ error: "#REF!" });
  });
  it("errors propagate through dependents", () => {
    const e = make({ A1: "=1/0", A2: "=A1+1", A3: "=SUM(A1:A2)" });
    expect(e.getValue("A2")).toEqual({ error: "#DIV/0!" });
    expect(e.getValue("A3")).toEqual({ error: "#DIV/0!" });
  });
});

describe("dependency-aware recalculation", () => {
  it("recomputes direct and transitive dependents", () => {
    const e = make({
      A1: "10",
      A2: "20",
      A3: "=SUM(A1:A2)",
      B1: "=A3*2",
      C1: "=B1+1",
    });
    expect(e.getValue("C1")).toBe(61);
    e.setCell("A1", "100");
    expect(e.getValue("A3")).toBe(120);
    expect(e.getValue("B1")).toBe(240);
    expect(e.getValue("C1")).toBe(241);
  });
  it("recomputes when a referenced empty cell is filled", () => {
    const e = make({ B1: "=A1+1" });
    expect(e.getValue("B1")).toBe(1);
    e.setCell("A1", "41");
    expect(e.getValue("B1")).toBe(42);
  });
  it("handles absolute references", () => {
    const e = make({ B2: "0.1", C1: "1000", C2: "=C1*$B$2" });
    expect(e.getValue("C2")).toBe(100);
    e.setCell("B2", "0.2");
    expect(e.getValue("C2")).toBe(200);
  });
  it("reports the changed set", () => {
    const e = make({ A1: "1", B1: "=A1", C1: "=B1", D1: "5" });
    const dirty = e.setCell("A1", "2");
    expect(dirty).toContain("A1");
    expect(dirty).toContain("B1");
    expect(dirty).toContain("C1");
    expect(dirty).not.toContain("D1");
  });
});

describe("circular references", () => {
  it("flags self-reference with #CIRC!", () => {
    const e = make({ A1: "=A1+1" });
    expect(e.getValue("A1")).toEqual({ error: "#CIRC!" });
  });
  it("flags mutual cycles with #CIRC!", () => {
    const e = make({ A1: "=B1+1", B1: "=A1+1" });
    expect(e.getValue("A1")).toEqual({ error: "#CIRC!" });
    expect(e.getValue("B1")).toEqual({ error: "#CIRC!" });
  });
  it("recovers when the cycle is broken", () => {
    const e = make({ A1: "=B1+1", B1: "=A1+1" });
    expect(e.getValue("A1")).toEqual({ error: "#CIRC!" });
    e.setCell("B1", "5");
    expect(e.getValue("A1")).toBe(6);
    expect(e.getValue("B1")).toBe(5);
  });
});

describe("formatting", () => {
  it("formats by cell format", () => {
    expect(formatValue(1234567.891, "general")).toBe("1234567.891");
    expect(formatValue(1234567.891, "thousands")).toBe("1,234,568");
    expect(formatValue(1234567.891, "currency")).toBe("1,234,567.89₮");
    expect(formatValue(0.1, "percent")).toBe("10%");
    expect(formatValue(1234.5, "decimal2")).toBe("1,234.50");
    expect(formatValue(null, "general")).toBe("");
    expect(formatValue({ error: "#DIV/0!" }, "currency")).toBe("#DIV/0!");
  });
  it("removes float noise in general format", () => {
    const e = make({ A1: "=0.1+0.2" });
    expect(formatValue(e.getValue("A1"), "general")).toBe("0.3");
  });
});
