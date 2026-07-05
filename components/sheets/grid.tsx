"use client";

import * as React from "react";
import type { SheetEngine } from "@/lib/formula/engine";
import { isErr } from "@/lib/formula/types";
import { formatValue } from "@/lib/formula/format";
import { colToLetter, keyOf } from "@/lib/formula/refs";
import type { CellState } from "@/lib/workbook";
import { cn } from "@/lib/utils";

export type Sel = { col: number; row: number };

const ROW_HEADER_W = 44;
const DEFAULT_COL_W = 96;

type CellHandlers = {
  onMouseDownCell: (col: number, row: number) => void;
  onDoubleClickCell: (col: number, row: number) => void;
  onEditChange: (value: string) => void;
  onEditKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
};

type RowProps = CellHandlers & {
  row: number;
  cols: number;
  engine: SheetEngine;
  cells: Record<string, CellState>;
  /** Column of the selection when it is on this row, else -1. */
  selCol: number;
  /** Edit draft when the actively-edited cell is on this row (source=cell), else null. */
  editDraft: string | null;
  /** Draft mirrored from the formula bar for display (source=bar), else null. */
  barDraft: string | null;
};

const GridRow = React.memo(function GridRow({
  row,
  cols,
  engine,
  cells,
  selCol,
  editDraft,
  barDraft,
  onMouseDownCell,
  onDoubleClickCell,
  onEditChange,
  onEditKeyDown,
}: RowProps) {
  const tds: React.ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    const key = keyOf(c, row);
    const cs = cells[key];
    const selected = c === selCol;
    const isEditingHere = selected && editDraft !== null;

    let content: React.ReactNode;
    if (isEditingHere) {
      content = (
        <input
          autoFocus
          value={editDraft}
          onChange={(e) => onEditChange(e.target.value)}
          onKeyDown={onEditKeyDown}
          className="absolute inset-0 z-10 h-full w-full border-2 border-accent bg-white px-1.5 font-sans text-[13px] outline-none"
          aria-label={`Нүд ${key}`}
        />
      );
    } else if (selected && barDraft !== null) {
      content = (
        <span className="block truncate px-1.5 text-[13px]">{barDraft}</span>
      );
    } else {
      const v = engine.getValue(key);
      const text = formatValue(v, cs?.format ?? "general");
      const numeric = typeof v === "number";
      const err = isErr(v);
      content = (
        <span
          className={cn(
            "block truncate px-1.5 text-[13px] leading-7",
            numeric && "text-right",
            err && "text-center font-medium text-destructive",
            cs?.bold && "font-bold"
          )}
        >
          {text}
        </span>
      );
    }

    tds.push(
      <td
        key={c}
        id={`azacell-${key}`}
        onMouseDown={(e) => {
          // Clicks inside the active editor must keep normal caret behavior
          if ((e.target as HTMLElement).tagName === "INPUT") return;
          e.preventDefault();
          onMouseDownCell(c, row);
        }}
        onDoubleClick={() => onDoubleClickCell(c, row)}
        className={cn(
          "relative h-7 cursor-cell overflow-hidden border-b border-r border-border/70 bg-card p-0 align-middle",
          cs?.assumption && "bg-accent/15",
          selected && "ring-2 ring-inset ring-accent"
        )}
      >
        {content}
      </td>
    );
  }

  return (
    <tr>
      <td
        className={cn(
          "sticky left-0 z-10 h-7 border-b border-r bg-secondary px-1 text-center text-[11px] font-medium text-muted-foreground select-none",
          selCol >= 0 && "bg-accent/25 font-bold text-primary"
        )}
      >
        {row + 1}
      </td>
      {tds}
    </tr>
  );
});

export function Grid({
  engine,
  cells,
  colWidths,
  cols,
  rows,
  sel,
  editDraft,
  barDraft,
  onResizeStart,
  ...handlers
}: CellHandlers & {
  engine: SheetEngine;
  cells: Record<string, CellState>;
  colWidths?: Record<number, number>;
  cols: number;
  rows: number;
  sel: Sel;
  editDraft: string | null;
  barDraft: string | null;
  onResizeStart: (col: number, e: React.MouseEvent) => void;
}) {
  // Keep the selected cell visible when navigating with the keyboard
  React.useEffect(() => {
    const el = document.getElementById(`azacell-${keyOf(sel.col, sel.row)}`);
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [sel]);

  const headers: React.ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    headers.push(
      <th
        key={c}
        className={cn(
          "sticky top-0 z-20 h-7 border-b border-r bg-secondary text-center text-[11px] font-semibold text-muted-foreground select-none",
          c === sel.col && "bg-accent/25 text-primary"
        )}
      >
        {colToLetter(c)}
        <span
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onResizeStart(c, e);
          }}
          className="absolute right-0 top-0 z-30 h-full w-1.5 cursor-col-resize hover:bg-accent"
          aria-hidden="true"
        />
      </th>
    );
  }

  const bodyRows: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    bodyRows.push(
      <GridRow
        key={r}
        row={r}
        cols={cols}
        engine={engine}
        cells={cells}
        selCol={sel.row === r ? sel.col : -1}
        editDraft={sel.row === r ? editDraft : null}
        barDraft={sel.row === r ? barDraft : null}
        {...handlers}
      />
    );
  }

  return (
    <table className="sheet-grid w-max table-fixed border-separate border-spacing-0">
      <colgroup>
        <col style={{ width: ROW_HEADER_W }} />
        {Array.from({ length: cols }, (_, c) => (
          <col key={c} style={{ width: colWidths?.[c] ?? DEFAULT_COL_W }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          <th className="sticky left-0 top-0 z-40 h-7 border-b border-r bg-secondary" />
          {headers}
        </tr>
      </thead>
      <tbody>{bodyRows}</tbody>
    </table>
  );
}
