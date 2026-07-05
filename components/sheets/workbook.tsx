"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Bold, Download, Plus, RotateCcw } from "lucide-react";
import { SheetEngine } from "@/lib/formula/engine";
import type { CellFormat } from "@/lib/formula/types";
import { csvEscape, FORMAT_LABELS, valueToCsvText } from "@/lib/formula/format";
import { keyOf, parseCellText } from "@/lib/formula/refs";
import {
  createTemplateWorkbook,
  loadWorkbook,
  saveWorkbook,
  type SheetData,
  type WorkbookData,
} from "@/lib/workbook";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Grid, type Sel } from "@/components/sheets/grid";

const COLS = 26;
const ROWS = 100;

type Editing = { value: string; source: "cell" | "bar" } | null;

export function WorkbookApp() {
  const searchParams = useSearchParams();
  const [wb, setWb] = React.useState<WorkbookData | null>(null);
  const [sel, setSel] = React.useState<Sel>({ col: 0, row: 0 });
  const [editing, setEditing] = React.useState<Editing>(null);
  const [renaming, setRenaming] = React.useState<{ id: string; value: string } | null>(null);
  const enginesRef = React.useRef(new Map<string, SheetEngine>());
  const gridWrapRef = React.useRef<HTMLDivElement>(null);

  // Refs mirroring state, so event handlers (and the synchronous blur that
  // focusGrid() triggers) always see the current values, never a stale
  // closure — and so grid handlers can be identity-stable for row memo.
  const editingRef = React.useRef<Editing>(null);
  const selRef = React.useRef(sel);
  selRef.current = sel;

  const activeSheet = React.useMemo(
    () => wb?.sheets.find((s) => s.id === wb.activeId) ?? wb?.sheets[0] ?? null,
    [wb]
  );
  const activeSheetRef = React.useRef(activeSheet);
  activeSheetRef.current = activeSheet;

  const setEditingBoth = React.useCallback((e: Editing) => {
    editingRef.current = e;
    setEditing(e);
  }, []);

  // Load from localStorage on mount; honor ?tab= deep links.
  React.useEffect(() => {
    const loaded = loadWorkbook();
    const tab = searchParams.get("tab");
    if (tab && loaded.sheets.some((s) => s.id === tab)) {
      loaded.activeId = tab;
    }
    setWb(loaded);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced autosave.
  React.useEffect(() => {
    if (!wb) return;
    const t = setTimeout(() => saveWorkbook(wb), 400);
    return () => clearTimeout(t);
  }, [wb]);

  const getEngine = React.useCallback((sheet: SheetData): SheetEngine => {
    let e = enginesRef.current.get(sheet.id);
    if (!e) {
      e = new SheetEngine(COLS, ROWS);
      e.setCells(
        Object.entries(sheet.cells).map(([k, c]) => [k, c.raw] as const)
      );
      enginesRef.current.set(sheet.id, e);
    }
    return e;
  }, []);

  const selKey = keyOf(sel.col, sel.row);
  const selCellState = activeSheet?.cells[selKey];

  const setCellRaw = React.useCallback((sheetId: string, key: string, raw: string) => {
    setWb((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sheets: prev.sheets.map((s) => {
          if (s.id !== sheetId) return s;
          const cells = { ...s.cells };
          const old = cells[key];
          if (raw === "" && !old?.bold && !old?.format && !old?.assumption) {
            delete cells[key];
          } else {
            cells[key] = { ...old, raw };
          }
          return { ...s, cells };
        }),
      };
    });
  }, []);

  const patchCellStyle = React.useCallback(
    (sheetId: string, key: string, patch: { bold?: boolean; format?: CellFormat }) => {
      setWb((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          sheets: prev.sheets.map((s) => {
            if (s.id !== sheetId) return s;
            const cells = { ...s.cells };
            cells[key] = { ...(cells[key] ?? { raw: "" }), ...patch };
            return { ...s, cells };
          }),
        };
      });
    },
    []
  );

  const moveSel = React.useCallback((dc: number, dr: number) => {
    setSel((p) => ({
      col: Math.min(COLS - 1, Math.max(0, p.col + dc)),
      row: Math.min(ROWS - 1, Math.max(0, p.row + dr)),
    }));
  }, []);

  const focusGrid = React.useCallback(() => {
    gridWrapRef.current?.focus();
  }, []);

  const commit = React.useCallback(
    (move: "down" | "right" | "stay") => {
      const ed = editingRef.current;
      const sheet = activeSheetRef.current;
      if (!ed || !sheet) return;
      const s = selRef.current;
      const key = keyOf(s.col, s.row);
      // Clear the editing ref BEFORE focusGrid can trigger a blur-commit re-entry
      setEditingBoth(null);
      getEngine(sheet).setCell(key, ed.value);
      setCellRaw(sheet.id, key, ed.value);
      if (move === "down") moveSel(0, 1);
      if (move === "right") moveSel(1, 0);
      focusGrid();
    },
    [getEngine, setCellRaw, moveSel, focusGrid, setEditingBoth]
  );

  const cancelEdit = React.useCallback(() => {
    // Ref cleared first so the formula bar's blur (from focusGrid) won't commit
    setEditingBoth(null);
    focusGrid();
  }, [setEditingBoth, focusGrid]);

  const startEdit = React.useCallback(
    (initial: string, source: "cell" | "bar" = "cell") => {
      setEditingBoth({ value: initial, source });
    },
    [setEditingBoth]
  );

  function clearSelectedCell() {
    if (!activeSheet) return;
    getEngine(activeSheet).setCell(selKey, "");
    setCellRaw(activeSheet.id, selKey, "");
  }

  // --- grid handlers (identity-stable so GridRow memo works) ---

  const onMouseDownCell = React.useCallback(
    (col: number, row: number) => {
      if (editingRef.current) commit("stay");
      setSel({ col, row });
      focusGrid();
    },
    [commit, focusGrid]
  );

  const onDoubleClickCell = React.useCallback(
    (col: number, row: number) => {
      const sheet = activeSheetRef.current;
      if (!sheet) return;
      setSel({ col, row });
      startEdit(getEngine(sheet).getRaw(keyOf(col, row)), "cell");
    },
    [getEngine, startEdit]
  );

  const onEditChange = React.useCallback(
    (value: string) => {
      const cur = editingRef.current;
      if (!cur) return;
      setEditingBoth({ ...cur, value });
    },
    [setEditingBoth]
  );

  const onEditKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit("down");
      } else if (e.key === "Tab") {
        e.preventDefault();
        commit("right");
      } else if (e.key === "Escape") {
        e.preventDefault();
        cancelEdit();
      }
      e.stopPropagation();
    },
    [commit, cancelEdit]
  );

  const onGridKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (editing || !activeSheet) return;
    const engine = getEngine(activeSheet);
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        moveSel(0, -1);
        return;
      case "ArrowDown":
        e.preventDefault();
        moveSel(0, 1);
        return;
      case "ArrowLeft":
        e.preventDefault();
        moveSel(-1, 0);
        return;
      case "ArrowRight":
        e.preventDefault();
        moveSel(1, 0);
        return;
      case "Tab":
        e.preventDefault();
        moveSel(e.shiftKey ? -1 : 1, 0);
        return;
      case "Enter":
      case "F2":
        e.preventDefault();
        startEdit(engine.getRaw(selKey), "cell");
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault();
        clearSelectedCell();
        return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
      e.preventDefault();
      patchCellStyle(activeSheet.id, selKey, { bold: !selCellState?.bold });
      return;
    }
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      startEdit(e.key, "cell");
    }
  };

  const onResizeStart = React.useCallback((col: number, e: React.MouseEvent) => {
    const sheet = activeSheetRef.current;
    if (!sheet) return;
    const sheetId = sheet.id;
    const startX = e.clientX;
    const startW = sheet.colWidths?.[col] ?? 96;
    const onMove = (ev: MouseEvent) => {
      const w = Math.max(48, Math.round(startW + ev.clientX - startX));
      setWb((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          sheets: prev.sheets.map((s) =>
            s.id === sheetId
              ? { ...s, colWidths: { ...s.colWidths, [col]: w } }
              : s
          ),
        };
      });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, []);

  // --- toolbar actions ---

  function addSheet() {
    if (editingRef.current) commit("stay");
    setWb((prev) => {
      if (!prev) return prev;
      const id = `s${Date.now()}`;
      return {
        ...prev,
        sheets: [
          ...prev.sheets,
          { id, name: `Хуудас ${prev.sheets.length + 1}`, cells: {} },
        ],
        activeId: id,
      };
    });
    setSel({ col: 0, row: 0 });
  }

  function resetTemplates() {
    if (
      !window.confirm(
        "Бүх хүснэгтийг анхны загварт буцаах уу? Таны өөрчлөлт устана."
      )
    ) {
      return;
    }
    enginesRef.current = new Map();
    setWb(createTemplateWorkbook());
    setSel({ col: 0, row: 0 });
    setEditingBoth(null);
  }

  function exportCsv() {
    if (editingRef.current) commit("stay");
    const sheet = activeSheetRef.current;
    if (!sheet) return;
    const engine = getEngine(sheet);
    let maxC = 0;
    let maxR = 0;
    for (const k of engine.usedKeys()) {
      const ref = parseCellText(k);
      if (!ref) continue;
      maxC = Math.max(maxC, ref.col);
      maxR = Math.max(maxR, ref.row);
    }
    const lines: string[] = [];
    for (let r = 0; r <= maxR; r++) {
      const fields: string[] = [];
      for (let c = 0; c <= maxC; c++) {
        fields.push(csvEscape(valueToCsvText(engine.getValue(keyOf(c, r)))));
      }
      lines.push(fields.join(","));
    }
    // UTF-8 BOM so Excel renders Cyrillic correctly
    const blob = new Blob(["﻿" + lines.join("\r\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${sheet.name}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function activateSheet(id: string) {
    if (editingRef.current) commit("stay");
    setWb((prev) => (prev ? { ...prev, activeId: id } : prev));
    setSel({ col: 0, row: 0 });
  }

  function commitRename() {
    if (!renaming) return;
    const name = renaming.value.trim();
    if (name) {
      setWb((prev) =>
        prev
          ? {
              ...prev,
              sheets: prev.sheets.map((s) =>
                s.id === renaming.id ? { ...s, name } : s
              ),
            }
          : prev
      );
    }
    setRenaming(null);
  }

  if (!wb || !activeSheet) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center text-muted-foreground">
        Ачааллаж байна…
      </div>
    );
  }

  const engine = getEngine(activeSheet);
  const barValue = editing ? editing.value : engine.getRaw(selKey);

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b bg-card px-3 py-2">
        <h1 className="mr-2 hidden text-sm font-bold text-primary md:block">
          Financial Workbook
        </h1>
        <Button
          variant={selCellState?.bold ? "default" : "outline"}
          size="icon"
          className="size-8"
          aria-label="Тод болгох"
          onClick={() =>
            patchCellStyle(activeSheet.id, selKey, {
              bold: !selCellState?.bold,
            })
          }
        >
          <Bold className="size-4" />
        </Button>
        <Select
          value={selCellState?.format ?? "general"}
          onValueChange={(v) =>
            patchCellStyle(activeSheet.id, selKey, {
              format: v as CellFormat,
            })
          }
        >
          <SelectTrigger className="h-8 w-44" aria-label="Тооны формат">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(FORMAT_LABELS) as CellFormat[]).map((f) => (
              <SelectItem key={f} value={f}>
                {FORMAT_LABELS[f]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="mx-1 h-6 w-px bg-border" />
        <Button variant="outline" size="sm" className="h-8" onClick={addSheet}>
          <Plus className="size-4" /> Шинэ хүснэгт
        </Button>
        <Button variant="outline" size="sm" className="h-8" onClick={exportCsv}>
          <Download className="size-4" /> CSV татах
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8"
          onClick={resetTemplates}
        >
          <RotateCcw className="size-4" /> Шинэчлэх
        </Button>
        <div className="ml-auto hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
          <span className="inline-block size-3 rounded-sm bg-accent/30 ring-1 ring-accent" />
          Таамаглалын нүд (засаж болно)
          <span className="mx-2 h-4 w-px bg-border" />
          Жишээ: =SUM(A1:A3)
        </div>
      </div>

      {/* Formula bar */}
      <div className="flex items-center gap-2 border-b bg-card px-3 py-1.5">
        <span className="w-14 shrink-0 rounded border bg-secondary px-2 py-1 text-center font-mono text-xs font-semibold text-primary">
          {selKey}
        </span>
        <span className="shrink-0 font-serif text-sm italic text-muted-foreground select-none">
          fx
        </span>
        <input
          value={barValue}
          onFocus={() => {
            const cur = editingRef.current;
            if (!cur) startEdit(engine.getRaw(selKey), "bar");
            else setEditingBoth({ ...cur, source: "bar" });
          }}
          onChange={(e) => onEditChange(e.target.value)}
          onBlur={() => {
            if (editingRef.current?.source === "bar") commit("stay");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit("stay");
            } else if (e.key === "Escape") {
              e.preventDefault();
              cancelEdit();
            }
          }}
          className="h-7 w-full min-w-0 flex-1 rounded border border-transparent bg-transparent px-2 font-mono text-[13px] outline-none focus:border-accent focus:bg-white"
          aria-label="Томьёоны мөр"
          spellCheck={false}
        />
      </div>

      {/* Grid */}
      <div
        ref={gridWrapRef}
        tabIndex={0}
        onKeyDown={onGridKeyDown}
        className="relative flex-1 overflow-auto bg-muted/40 outline-none"
      >
        <Grid
          engine={engine}
          cells={activeSheet.cells}
          colWidths={activeSheet.colWidths}
          cols={COLS}
          rows={ROWS}
          sel={sel}
          editDraft={editing?.source === "cell" ? editing.value : null}
          barDraft={editing?.source === "bar" ? editing.value : null}
          onMouseDownCell={onMouseDownCell}
          onDoubleClickCell={onDoubleClickCell}
          onEditChange={onEditChange}
          onEditKeyDown={onEditKeyDown}
          onResizeStart={onResizeStart}
        />
      </div>

      {/* Sheet tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-t bg-card px-2 py-1.5">
        {wb.sheets.map((s) => {
          const active = s.id === activeSheet.id;
          if (renaming?.id === s.id) {
            return (
              <input
                key={s.id}
                autoFocus
                value={renaming.value}
                onChange={(e) =>
                  setRenaming({ id: s.id, value: e.target.value })
                }
                onBlur={commitRename}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitRename();
                  if (e.key === "Escape") setRenaming(null);
                }}
                className="h-7 w-40 rounded border border-accent px-2 text-xs outline-none"
                aria-label="Хүснэгтийн нэр"
              />
            );
          }
          return (
            <button
              key={s.id}
              onClick={() => activateSheet(s.id)}
              onDoubleClick={() => setRenaming({ id: s.id, value: s.name })}
              title="Давхар товшиж нэр солино"
              className={cn(
                "h-7 shrink-0 rounded-md px-3 text-xs font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {s.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
