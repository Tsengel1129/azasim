import { isErr, type CellFormat, type CellValue } from "./types";
import { formatNumberGeneral } from "./evaluator";

export const FORMAT_LABELS: Record<CellFormat, string> = {
  general: "Ерөнхий",
  thousands: "1,000 мянгачлал",
  currency: "₮ валют",
  percent: "% хувь",
  decimal2: "0.00",
};

/** Render a computed cell value for display with the given number format. */
export function formatValue(v: CellValue, fmt: CellFormat = "general"): string {
  if (v === null) return "";
  if (isErr(v)) return v.error;
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "string") return v;

  switch (fmt) {
    case "thousands":
      return v.toLocaleString("en-US", { maximumFractionDigits: 0 });
    case "currency":
      return (
        v.toLocaleString("en-US", {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        }) + "₮"
      );
    case "percent": {
      const pct = v * 100;
      const s = Number.isInteger(pct)
        ? String(pct)
        : pct.toLocaleString("en-US", { maximumFractionDigits: 2 });
      return s + "%";
    }
    case "decimal2":
      return v.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    case "general":
    default:
      return formatNumberGeneral(v);
  }
}

/** Raw (unformatted) text of a computed value — used for CSV export. */
export function valueToCsvText(v: CellValue): string {
  if (v === null) return "";
  if (isErr(v)) return v.error;
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return formatNumberGeneral(v);
  return v;
}

export function csvEscape(field: string): string {
  if (/[",\n\r]/.test(field)) {
    return '"' + field.replace(/"/g, '""') + '"';
  }
  return field;
}
