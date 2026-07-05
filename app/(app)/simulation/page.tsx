"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Lightbulb,
  Lock,
  RotateCcw,
  Trophy,
} from "lucide-react";

import { Page } from "@/components/shell/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { formatMNT, kpis, simulationMonths } from "@/lib/mock-data";

// Local account options for the month-6 demo case
const accountOptions: string[] = [
  "1401 Бараа материал",
  "1301 НӨАТ-ын авлага",
  "1102 Банкин дахь харилцах данс",
  "2101 Дансны өглөг",
  "5101 Борлуулалтын орлого",
  "6201 Цалингийн зардал",
];

// Hardcoded answer key (debit rows accepted in either order)
const answerDebits: { account: string; amount: number }[] = [
  { account: "1401 Бараа материал", amount: 5_000_000 },
  { account: "1301 НӨАТ-ын авлага", amount: 500_000 },
];
const answerCredit: { account: string; amount: number } = {
  account: "2101 Дансны өглөг",
  amount: 5_500_000,
};

type EntryRow = {
  account: string;
  amount: string;
};

type GradeResult = "correct" | "wrong" | null;

const emptyRow: EntryRow = { account: "", amount: "" };

// Parse an amount string as a number, ignoring thousand separators and spaces.
function parseAmount(raw: string): number {
  const cleaned = raw.replace(/[\s,'₮]/g, "");
  if (cleaned === "") return NaN;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function rowMatches(
  row: { account: string; amount: number },
  key: { account: string; amount: number }
): boolean {
  return row.account === key.account && row.amount === key.amount;
}

function StepCircle({
  status,
  month,
}: {
  status: "done" | "active" | "locked";
  month: number;
}) {
  if (status === "done") {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-primary text-primary-foreground">
        <Check className="size-4" strokeWidth={3} />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-card text-sm font-bold text-primary ring-4 ring-accent/25">
        {month}
      </span>
    );
  }
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground">
      <Lock className="size-3.5" />
    </span>
  );
}

export default function SimulationPage() {
  const simScore =
    kpis.find((k) => k.key === "simulation")?.value ?? 0;
  const activeMonth = simulationMonths.find((m) => m.status === "active");
  const doneCount = simulationMonths.filter(
    (m) => m.status === "done"
  ).length;

  const [debitRows, setDebitRows] = useState<EntryRow[]>([
    { ...emptyRow },
    { ...emptyRow },
  ]);
  const [creditRow, setCreditRow] = useState<EntryRow>({ ...emptyRow });
  const [result, setResult] = useState<GradeResult>(null);
  // Bumped on reset to remount the Selects so they return to placeholder state
  const [formKey, setFormKey] = useState<number>(0);

  const debitTotal = debitRows.reduce((sum, r) => {
    const n = parseAmount(r.amount);
    return sum + (Number.isNaN(n) ? 0 : n);
  }, 0);
  const creditParsed = parseAmount(creditRow.amount);
  const creditTotal = Number.isNaN(creditParsed) ? 0 : creditParsed;

  function updateDebitRow(index: number, patch: Partial<EntryRow>) {
    setDebitRows((rows) =>
      rows.map((row, i) => (i === index ? { ...row, ...patch } : row))
    );
  }

  function handleGrade() {
    const d = debitRows.map((r) => ({
      account: r.account,
      amount: parseAmount(r.amount),
    }));
    const debitOk =
      (rowMatches(d[0], answerDebits[0]) &&
        rowMatches(d[1], answerDebits[1])) ||
      (rowMatches(d[0], answerDebits[1]) &&
        rowMatches(d[1], answerDebits[0]));
    const creditOk = rowMatches(
      { account: creditRow.account, amount: parseAmount(creditRow.amount) },
      answerCredit
    );
    setResult(debitOk && creditOk ? "correct" : "wrong");
  }

  function handleReset() {
    setDebitRows([{ ...emptyRow }, { ...emptyRow }]);
    setCreditRow({ ...emptyRow });
    setResult(null);
    setFormKey((k) => k + 1);
  }

  return (
    <Page
      title="My Simulation"
      subtitle="Бодит компанийн 12 сарын цикл"
      actions={
        <Badge
          variant="outline"
          className="gap-1.5 border-accent/40 bg-accent/10 px-3 py-1.5 text-sm font-semibold text-primary"
        >
          <Trophy className="text-accent" />
          Simulation Score: {simScore}
        </Badge>
      }
    >
      <div className="grid items-start gap-6 lg:grid-cols-3">
        {/* A) 12-month vertical stepper */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>12 сарын цикл</CardTitle>
            <CardDescription>
              {doneCount}/12 сар амжилттай дууссан
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol>
              {simulationMonths.map((m, i) => (
                <li
                  key={m.month}
                  className="relative flex gap-4 pb-6 last:pb-0"
                >
                  {i < simulationMonths.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-10 bottom-1 left-[17px] w-0.5 rounded-full",
                        m.status === "done" ? "bg-accent/50" : "bg-border"
                      )}
                    />
                  )}
                  <StepCircle status={m.status} month={m.month} />
                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "text-sm font-semibold",
                          m.status === "locked"
                            ? "text-muted-foreground"
                            : "text-foreground"
                        )}
                      >
                        {m.label}
                      </span>
                      {m.status === "done" &&
                        typeof m.score === "number" && (
                          <Badge variant="secondary">{m.score} оноо</Badge>
                        )}
                      {m.status === "active" && (
                        <Badge className="bg-accent text-accent-foreground">
                          Идэвхтэй
                        </Badge>
                      )}
                    </div>
                    <p
                      className={cn(
                        "mt-0.5 text-sm",
                        m.status === "locked"
                          ? "text-muted-foreground/70"
                          : "text-muted-foreground"
                      )}
                    >
                      {m.topic}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* B) Playable demo case for month 6 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">6-р сарын кейс</CardTitle>
            {activeMonth && (
              <CardDescription>{activeMonth.topic}</CardDescription>
            )}
            <CardAction>
              <Badge className="bg-accent text-accent-foreground">
                Идэвхтэй
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-xl border border-border bg-secondary/60 p-4">
              <p className="text-sm leading-relaxed text-foreground md:text-base">
                Компани 5,500,000₮-ийн бараа НӨАТ-тэй худалдан авав. Зохих
                журналын бичилтийг хийнэ үү.
              </p>
              <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-accent" />
                НӨАТ 10% гэж үзнэ (демо таамаглал).
              </p>
            </div>

            <div className="gold-divider" aria-hidden="true" />

            {/* Journal entry form */}
            <div key={formKey} className="space-y-3">
              <div className="hidden gap-2 sm:grid sm:grid-cols-[6rem_1fr_11rem]">
                <span />
                <span className="text-xs font-medium text-muted-foreground">
                  Данс
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  Дүн
                </span>
              </div>

              {debitRows.map((row, i) => (
                <div
                  key={`debit-${i}`}
                  className="grid gap-2 sm:grid-cols-[6rem_1fr_11rem] sm:items-center"
                >
                  <Label
                    htmlFor={`debit-amount-${i}`}
                    className="text-muted-foreground"
                  >
                    Дебет {i + 1}
                  </Label>
                  <Select
                    value={row.account}
                    onValueChange={(value) =>
                      updateDebitRow(i, { account: value })
                    }
                  >
                    <SelectTrigger className="w-full bg-card">
                      <SelectValue placeholder="Данс сонгох" />
                    </SelectTrigger>
                    <SelectContent>
                      {accountOptions.map((acc) => (
                        <SelectItem key={acc} value={acc}>
                          {acc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    id={`debit-amount-${i}`}
                    type="text"
                    inputMode="numeric"
                    placeholder="Дүн"
                    className="bg-card text-right tabular-nums"
                    value={row.amount}
                    onChange={(e) =>
                      updateDebitRow(i, { amount: e.target.value })
                    }
                  />
                </div>
              ))}

              <div className="grid gap-2 sm:grid-cols-[6rem_1fr_11rem] sm:items-center">
                <Label
                  htmlFor="credit-amount"
                  className="text-muted-foreground"
                >
                  Кредит
                </Label>
                <Select
                  value={creditRow.account}
                  onValueChange={(value) =>
                    setCreditRow((r) => ({ ...r, account: value }))
                  }
                >
                  <SelectTrigger className="w-full bg-card">
                    <SelectValue placeholder="Данс сонгох" />
                  </SelectTrigger>
                  <SelectContent>
                    {accountOptions.map((acc) => (
                      <SelectItem key={acc} value={acc}>
                        {acc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  id="credit-amount"
                  type="text"
                  inputMode="numeric"
                  placeholder="Дүн"
                  className="bg-card text-right tabular-nums"
                  value={creditRow.amount}
                  onChange={(e) =>
                    setCreditRow((r) => ({ ...r, amount: e.target.value }))
                  }
                />
              </div>
            </div>

            {/* Live totals */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg bg-muted/60 px-3 py-2 text-sm tabular-nums">
              <span className="text-muted-foreground">
                Дебет нийт:{" "}
                <span className="font-semibold text-foreground">
                  {formatMNT(debitTotal)}
                </span>
              </span>
              <span className="text-muted-foreground">
                Кредит нийт:{" "}
                <span className="font-semibold text-foreground">
                  {formatMNT(creditTotal)}
                </span>
              </span>
              {debitTotal > 0 && debitTotal === creditTotal && (
                <span className="inline-flex items-center gap-1 font-medium text-success">
                  <Check className="size-3.5" />
                  Тэнцсэн
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button className="btn-gold" onClick={handleGrade}>
                Бичилт хийх
              </Button>
              <Button variant="ghost" onClick={handleReset}>
                <RotateCcw />
                Дахин эхлүүлэх
              </Button>
            </div>

            {result === "correct" && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 p-4"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
                <div>
                  <p className="font-semibold text-success">
                    Зөв байна! +10 оноо 🎉
                  </p>
                  <p className="mt-1 text-sm text-foreground/80">
                    Маш сайн! НӨАТ-ын авлагыг тусад нь дебетлэж, дебет кредит
                    хоёрыг тэнцүүлж чадлаа.
                  </p>
                </div>
              </div>
            )}

            {result === "wrong" && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4"
              >
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
                <p className="text-sm leading-relaxed text-destructive">
                  Дахин оролдоорой. Санамж: НӨАТ-ын авлагыг тусад нь
                  дебетлэхээ мартав уу? Дебет, кредит тэнцэж байгаа эсэхээ
                  шалгаарай.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Page>
  );
}
