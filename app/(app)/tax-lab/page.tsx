"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Info,
  ReceiptText,
  ShieldCheck,
  Table2,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Page } from "@/components/shell/page";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatMNT } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// --- helpers -----------------------------------------------------------

function parseNum(value: string): number {
  const n = parseFloat(value.replace(/,/g, ""));
  return Number.isNaN(n) ? 0 : n;
}

function MoneyField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0"
      />
    </div>
  );
}

function AssumptionField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-dark uppercase">
          Таамаглал
        </span>
      </div>
      <Input
        id={id}
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0"
        className="border-accent/50 bg-accent/10 focus-visible:ring-accent/40"
      />
    </div>
  );
}

function ResultRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={cn(
          "text-sm",
          highlight ? "font-semibold text-foreground" : "text-muted-foreground"
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "tabular-nums",
          highlight ? "text-base font-bold text-primary" : "text-sm font-medium text-foreground"
        )}
      >
        {formatMNT(Math.round(value))}
      </span>
    </div>
  );
}

function ResultsBlock({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="gold-divider mb-3" />
      <div className="space-y-2 rounded-lg bg-secondary/50 p-3">{children}</div>
    </div>
  );
}

function CalcCard({
  icon: Icon,
  title,
  fullName,
  caseText,
  sheetHref,
  children,
}: {
  icon: LucideIcon;
  title: string;
  fullName: string;
  caseText: string;
  sheetHref: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/15">
            <Icon className="size-5" />
          </span>
          <div className="space-y-1">
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription>{fullName}</CardDescription>
          </div>
        </div>
        <p className="mt-1 rounded-md bg-secondary/60 px-3 py-2 text-sm text-foreground/80">
          {caseText}
        </p>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">{children}</CardContent>
      <CardFooter>
        <Button asChild variant="outline" size="sm">
          <Link href={sheetHref}>
            <Table2 />
            Хүснэгтэд нээх
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

// --- calculators -------------------------------------------------------

function VatCard() {
  const [sales, setSales] = useState<string>("45,000,000");
  const [purchases, setPurchases] = useState<string>("28,000,000");
  const [rate, setRate] = useState<string>("10");

  const outputVat = (parseNum(sales) * parseNum(rate)) / 100;
  const inputVat = (parseNum(purchases) * parseNum(rate)) / 100;
  const payable = outputVat - inputVat;

  return (
    <CalcCard
      icon={ReceiptText}
      title="НӨАТ"
      fullName="Нэмэгдсэн өртгийн албан татвар"
      caseText="Кейс: Компани сард 45,000,000₮-ийн борлуулалт, 28,000,000₮-ийн худалдан авалт хийжээ."
      sheetHref="/sheets?tab=vat"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <MoneyField id="vat-sales" label="Борлуулалт (₮)" value={sales} onChange={setSales} />
        <MoneyField
          id="vat-purchases"
          label="Худалдан авалт (₮)"
          value={purchases}
          onChange={setPurchases}
        />
      </div>
      <AssumptionField id="vat-rate" label="НӨАТ хувь" value={rate} onChange={setRate} />
      <ResultsBlock>
        <ResultRow label="Гарах НӨАТ (борлуулалт)" value={outputVat} />
        <ResultRow label="Орох НӨАТ (худалдан авалт)" value={inputVat} />
        <ResultRow label="Төлөх НӨАТ" value={payable} highlight />
      </ResultsBlock>
    </CalcCard>
  );
}

function CitCard() {
  const [income, setIncome] = useState<string>("120,000,000");
  const [threshold, setThreshold] = useState<string>("6,000,000,000");
  const [lowRate, setLowRate] = useState<string>("10");
  const [highRate, setHighRate] = useState<string>("25");

  const inc = parseNum(income);
  const thr = parseNum(threshold);
  const lowPart = (Math.min(inc, thr) * parseNum(lowRate)) / 100;
  const highPart = (Math.max(inc - thr, 0) * parseNum(highRate)) / 100;
  const tax = lowPart + highPart;

  return (
    <CalcCard
      icon={Building2}
      title="ААНОАТ"
      fullName="Аж ахуйн нэгжийн орлогын албан татвар"
      caseText="Кейс: Компанийн жилийн татвар ногдох орлого 120,000,000₮ байв."
      sheetHref="/sheets?tab=cit"
    >
      <MoneyField
        id="cit-income"
        label="Татвар ногдох орлого (₮)"
        value={income}
        onChange={setIncome}
      />
      <AssumptionField id="cit-threshold" label="Босго" value={threshold} onChange={setThreshold} />
      <div className="grid gap-3 sm:grid-cols-2">
        <AssumptionField id="cit-low" label="Доод хувь" value={lowRate} onChange={setLowRate} />
        <AssumptionField id="cit-high" label="Дээд хувь" value={highRate} onChange={setHighRate} />
      </div>
      <ResultsBlock>
        <ResultRow label="Доод шатлалын татвар" value={lowPart} />
        <ResultRow label="Дээд шатлалын татвар" value={highPart} />
        <ResultRow label="Төлөх ААНОАТ" value={tax} highlight />
      </ResultsBlock>
    </CalcCard>
  );
}

function PitCard() {
  const [salary, setSalary] = useState<string>("2,500,000");
  const [rate, setRate] = useState<string>("10");

  const sal = parseNum(salary);
  const tax = (sal * parseNum(rate)) / 100;

  return (
    <CalcCard
      icon={Wallet}
      title="ХХОАТ"
      fullName="Хувь хүний орлогын албан татвар"
      caseText="Кейс: Ажилтны сарын үндсэн цалин 2,500,000₮ байна."
      sheetHref="/sheets?tab=blank"
    >
      <MoneyField id="pit-salary" label="Сарын цалин (₮)" value={salary} onChange={setSalary} />
      <AssumptionField id="pit-rate" label="ХХОАТ хувь" value={rate} onChange={setRate} />
      <ResultsBlock>
        <ResultRow label="Төлөх ХХОАТ" value={tax} highlight />
        <ResultRow label="Гарт олгох цалин" value={sal - tax} />
      </ResultsBlock>
    </CalcCard>
  );
}

function SsCard() {
  const [salary, setSalary] = useState<string>("2,500,000");
  const [employeeRate, setEmployeeRate] = useState<string>("11.5");
  const [employerRate, setEmployerRate] = useState<string>("12.5");

  const sal = parseNum(salary);
  const employee = (sal * parseNum(employeeRate)) / 100;
  const employer = (sal * parseNum(employerRate)) / 100;

  return (
    <CalcCard
      icon={ShieldCheck}
      title="НДШ"
      fullName="Нийгмийн даатгалын шимтгэл"
      caseText="Кейс: Ажилтны сарын цалин 2,500,000₮ — ажилтан ба ажил олгогчийн НДШ-ийг тооцоолно."
      sheetHref="/sheets?tab=blank"
    >
      <MoneyField id="ss-salary" label="Сарын цалин (₮)" value={salary} onChange={setSalary} />
      <div className="grid gap-3 sm:grid-cols-2">
        <AssumptionField
          id="ss-employee"
          label="Ажилтан хувь"
          value={employeeRate}
          onChange={setEmployeeRate}
        />
        <AssumptionField
          id="ss-employer"
          label="Ажил олгогч хувь"
          value={employerRate}
          onChange={setEmployerRate}
        />
      </div>
      <ResultsBlock>
        <ResultRow label="Ажилтны НДШ" value={employee} />
        <ResultRow label="Ажил олгогчийн НДШ" value={employer} />
        <ResultRow label="Нийт НДШ" value={employee + employer} highlight />
      </ResultsBlock>
    </CalcCard>
  );
}

// --- page --------------------------------------------------------------

export default function TaxLabPage() {
  return (
    <Page title="My Tax Lab" subtitle="Татварын тооцоолол ба кейсүүд">
      <div className="mb-6 flex items-start gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2.5">
        <Info className="mt-0.5 size-4 shrink-0 text-accent-dark" aria-hidden="true" />
        <p className="text-sm text-foreground/80">
          Бүх хувь хэмжээ нь демо зорилготой таамаглал — хууль зүйн зөвлөгөө биш.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <VatCard />
        <CitCard />
        <PitCard />
        <SsCard />
      </div>
    </Page>
  );
}
