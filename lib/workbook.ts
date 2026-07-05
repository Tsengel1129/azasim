import type { CellFormat } from "@/lib/formula/types";

// Workbook document model + the five seeded template tabs + localStorage persistence.
// All tax rates live in highlighted "assumption" cells — editable demo placeholders,
// never hardcoded inside formulas.

export type CellState = {
  raw: string;
  bold?: boolean;
  format?: CellFormat;
  /** Highlighted editable demo-assumption cell (tax rates, thresholds). */
  assumption?: boolean;
};

export type SheetData = {
  id: string;
  name: string;
  cells: Record<string, CellState>;
  colWidths?: Record<number, number>;
};

export type WorkbookData = {
  version: 1;
  sheets: SheetData[];
  activeId: string;
};

const STORAGE_KEY = "aza_workbook_v1";

type C = CellState;
const b = (raw: string): C => ({ raw, bold: true });
const t = (raw: string): C => ({ raw });
const n = (raw: string, format: CellFormat = "thousands"): C => ({ raw, format });
const nb = (raw: string, format: CellFormat = "thousands"): C => ({
  raw,
  format,
  bold: true,
});
const assume = (raw: string, format: CellFormat): C => ({
  raw,
  format,
  assumption: true,
  bold: true,
});

function vatTemplate(): SheetData {
  return {
    id: "vat",
    name: "НӨАТ тооцоолол",
    colWidths: { 0: 90, 1: 210, 2: 130, 3: 130 },
    cells: {
      A1: b("НӨАТ тооцоолол"),
      A2: t("НӨАТ хувь (таамаглал)"),
      B2: assume("0.1", "percent"),

      A4: b("БОРЛУУЛАЛТ"),
      A5: b("Огноо"),
      B5: b("Гүйлгээ"),
      C5: b("Дүн (₮)"),
      D5: b("НӨАТ"),
      A6: t("06-05"),
      B6: t("Бараа борлуулалт №1"),
      C6: n("12500000"),
      D6: n("=C6*$B$2"),
      A7: t("06-12"),
      B7: t("Бараа борлуулалт №2"),
      C7: n("8400000"),
      D7: n("=C7*$B$2"),
      A8: t("06-21"),
      B8: t("Үйлчилгээний орлого"),
      C8: n("5600000"),
      D8: n("=C8*$B$2"),
      A9: b("Нийт"),
      C9: nb("=SUM(C6:C8)"),
      D9: nb("=SUM(D6:D8)"),

      A11: b("ХУДАЛДАН АВАЛТ"),
      A12: b("Огноо"),
      B12: b("Гүйлгээ"),
      C12: b("Дүн (₮)"),
      D12: b("НӨАТ"),
      A13: t("06-03"),
      B13: t("Түүхий эд"),
      C13: n("7200000"),
      D13: n("=C13*$B$2"),
      A14: t("06-15"),
      B14: t("Тээврийн үйлчилгээ"),
      C14: n("1800000"),
      D14: n("=C14*$B$2"),
      A15: t("06-24"),
      B15: t("Сэлбэг материал"),
      C15: n("2400000"),
      D15: n("=C15*$B$2"),
      A16: b("Нийт"),
      C16: nb("=SUM(C13:C15)"),
      D16: nb("=SUM(D13:D15)"),

      A18: b("Төлөх НӨАТ"),
      D18: nb("=D9-D16", "currency"),
    },
  };
}

function citTemplate(): SheetData {
  return {
    id: "cit",
    name: "ААНОАТ",
    colWidths: { 0: 260, 1: 160 },
    cells: {
      A1: b("ААНОАТ тооцоолол"),
      A3: b("Таамаглал (демо)"),
      A4: t("Босго (₮)"),
      B4: assume("6000000000", "thousands"),
      A5: t("Доод хувь"),
      B5: assume("0.1", "percent"),
      A6: t("Дээд хувь"),
      B6: assume("0.25", "percent"),

      A8: t("Тайлант үеийн санхүүгийн ашиг"),
      B8: n("6800000000"),

      A10: b("Үл хамаарах зардлын нэмэгдэл"),
      A11: t("Торгууль, алданги"),
      B11: n("120000000"),
      A12: t("Хязгаар давсан төлөөлөлийн зардал"),
      B12: n("80000000"),
      A13: t("Ажилтны урамшууллын нөөц"),
      B13: n("200000000"),

      A15: b("Татвар ногдох орлого"),
      B15: nb("=B8+SUM(B11:B13)"),

      A17: b("ААНОАТ"),
      B17: nb("=IF(B15<=B4, B15*B5, B4*B5+(B15-B4)*B6)", "currency"),
      A18: t("Дундаж татварын хувь"),
      B18: n("=B17/B15", "percent"),
    },
  };
}

function deferredTemplate(): SheetData {
  return {
    id: "deferred",
    name: "Хойшлогдсон татвар",
    colWidths: { 0: 210, 1: 130, 2: 130, 3: 120, 4: 120 },
    cells: {
      A1: b("Хойшлогдсон татварын тооцоолол"),
      A2: t("Татварын хувь (таамаглал)"),
      B2: assume("0.1", "percent"),

      A4: b("Хөрөнгө"),
      B4: b("Дансны үнэ"),
      C4: b("Татварын суурь"),
      D4: b("Түр зөрүү"),
      E4: b("DTL / DTA"),
      A5: t("Үндсэн хөрөнгө"),
      B5: n("45000000"),
      C5: n("38000000"),
      D5: n("=B5-C5"),
      E5: n("=D5*$B$2"),
      A6: t("Бараа материал"),
      B6: n("12800000"),
      C6: n("13500000"),
      D6: n("=B6-C6"),
      E6: n("=D6*$B$2"),
      A7: t("Дансны авлага"),
      B7: n("7150000"),
      C7: n("7800000"),
      D7: n("=B7-C7"),
      E7: n("=D7*$B$2"),
      A8: t("Урьдчилж төлсөн зардал"),
      B8: n("3200000"),
      C8: n("2400000"),
      D8: n("=B8-C8"),
      E8: n("=D8*$B$2"),
      A9: b("Нийт"),
      D9: nb("=SUM(D5:D8)"),
      E9: nb("=SUM(E5:E8)", "currency"),

      A11: t("Тайлбар: эерэг зөрүү → DTL (өглөг), сөрөг зөрүү → DTA (хөрөнгө)"),
    },
  };
}

function journalTemplate(): SheetData {
  return {
    id: "journal",
    name: "Ерөнхий журнал",
    colWidths: { 0: 90, 1: 230, 2: 130, 3: 130 },
    cells: {
      A1: b("Ерөнхий журнал"),
      A3: b("Огноо"),
      B3: b("Данс"),
      C3: b("Дебет"),
      D3: b("Кредит"),
      A4: t("06-05"),
      B4: t("Бараа материал"),
      C4: n("5000000"),
      A5: t("06-05"),
      B5: t("НӨАТ-ын авлага"),
      C5: n("500000"),
      A6: t("06-05"),
      B6: t("Дансны өглөг"),
      D6: n("5500000"),
      A7: t("06-20"),
      B7: t("Цалингийн зардал"),
      C7: n("2600000"),
      A8: t("06-20"),
      B8: t("Банкин дахь харилцах данс"),
      D8: n("2600000"),

      A10: b("Нийт"),
      C10: nb("=SUM(C4:C8)"),
      D10: nb("=SUM(D4:D8)"),

      A12: b("Шалгалт"),
      B12: b('=IF(C10=D10,"Тэнцсэн ✓","Алдаа: зөрүүтэй")'),
    },
  };
}

function blankTemplate(): SheetData {
  return { id: "blank", name: "Хоосон хуудас", cells: {} };
}

export function createTemplateWorkbook(): WorkbookData {
  return {
    version: 1,
    sheets: [
      vatTemplate(),
      citTemplate(),
      deferredTemplate(),
      journalTemplate(),
      blankTemplate(),
    ],
    activeId: "vat",
  };
}

export function loadWorkbook(): WorkbookData {
  if (typeof window === "undefined") return createTemplateWorkbook();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createTemplateWorkbook();
    const parsed = JSON.parse(raw) as WorkbookData;
    if (
      parsed &&
      parsed.version === 1 &&
      Array.isArray(parsed.sheets) &&
      parsed.sheets.length > 0
    ) {
      return parsed;
    }
  } catch {
    // corrupted storage — fall back to templates
  }
  return createTemplateWorkbook();
}

export function saveWorkbook(wb: WorkbookData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wb));
  } catch {
    // storage full/unavailable — persistence is best-effort in the demo
  }
}
