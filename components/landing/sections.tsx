import { Fragment } from "react";
import {
  BookOpen,
  BookOpenCheck,
  Building2,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  FileBarChart,
  FileCheck,
  FileSpreadsheet,
  ReceiptText,
  SearchCheck,
  ShieldCheck,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { BrandImage } from "@/components/brand-image";
import { Card, CardContent } from "@/components/ui/card";
import { IMAGES } from "@/lib/images";
import { kpis } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { RingGauge } from "./ring-gauge";

function SectionHeading({
  eyebrow,
  title,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      {eyebrow && (
        <p
          className={cn(
            "mb-2 text-sm font-semibold tracking-widest uppercase",
            dark ? "text-brand-cyan" : "text-gold-dark"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-2xl font-bold tracking-tight md:text-4xl",
          dark ? "text-gold-bright" : "text-foreground"
        )}
      >
        {title}
      </h2>
      <div className="gold-divider mx-auto mt-4 w-24" aria-hidden="true" />
    </div>
  );
}

/* 5.3 — Social-proof stat strip */

const proofItems: string[] = [
  "30,000+ ААН",
  "20,000+ НББ",
  "500+ ТМЗ",
  "Аудитын компаниуд",
  "ERP хөгжүүлэгчид",
  "Их сургуулиуд",
];

function splitProof(item: string): { num: string | null; label: string } {
  const match = item.match(/^([\d,]+\+)\s+(.*)$/);
  return match
    ? { num: match[1], label: match[2] }
    : { num: null, label: item };
}

export function StatStrip() {
  return (
    <section className="bg-navy-900">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-8 md:gap-x-0 md:px-6 lg:px-8">
        {proofItems.map((item, i) => {
          const { num, label } = splitProof(item);
          return (
            <Fragment key={item}>
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-7 hidden h-6 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent md:block"
                />
              )}
              <span className="inline-flex items-baseline gap-1.5 text-sm font-semibold tracking-wide">
                {num && (
                  <span className="text-base font-bold text-gold-bright md:text-lg">
                    {num}
                  </span>
                )}
                <span className="text-gold/90">{label}</span>
              </span>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}

/* 5.4 — Core value prop */

const features: { icon: LucideIcon; name: string; desc: string }[] = [
  {
    icon: BookOpenCheck,
    name: "IFRS Accounting Engine",
    desc: "СТОУС-ын дагуу бүртгэл хийх",
  },
  {
    icon: Calculator,
    name: "Tax Compliance Lab",
    desc: "НӨАТ, ААНОАТ, ХХОАТ, НДШ тооцоолох",
  },
  {
    icon: FileSpreadsheet,
    name: "Financial Reporting Studio",
    desc: "Санхүүгийн тайлан гаргах",
  },
  {
    icon: SearchCheck,
    name: "Audit & Review",
    desc: "Алдаа илрүүлэх",
  },
  {
    icon: Workflow,
    name: "ERP Workflow",
    desc: "Систем дээр ажиллах",
  },
  {
    icon: Users,
    name: "Consultant Training",
    desc: "Клиенттэй ажиллах ур чадвар",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Боломжууд"
          title="Нягтлан бодогчийн ажлыг эхнээс нь дуустал хийж сурна"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.name}
                className="gap-0 rounded-2xl border-border/70 bg-card shadow-sm transition-all hover:border-gold/40 hover:shadow-md"
              >
                <CardContent className="flex flex-col gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-bright/30 to-gold/15 text-gold-dark ring-1 ring-gold/50">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {feature.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 5.5 — Real-world simulation: the 12-month cycle ring */

const cycleSteps: { mn: string; en: string; icon: LucideIcon }[] = [
  { mn: "Худалдан авалтын нэхэмжлэх", en: "Purchase Invoice", icon: ReceiptText },
  { mn: "Журналын бичилт", en: "Journal Entry", icon: BookOpen },
  { mn: "Татварын тооцоолол", en: "Tax Calculation", icon: Calculator },
  { mn: "Цалингийн тооцоо", en: "Payroll", icon: Wallet },
  { mn: "Үндсэн хөрөнгө", en: "Fixed Asset", icon: Building2 },
  { mn: "Сар эцсийн хаалт", en: "Month-End Closing", icon: CalendarCheck },
  { mn: "Санхүүгийн тайлан", en: "Financial Statements", icon: FileBarChart },
  { mn: "Татварын тайлан", en: "Tax Return", icon: FileCheck },
  { mn: "Аудитын хяналт", en: "Audit Review", icon: ShieldCheck },
];

// Node centers sit on a circle at this % radius from the container center.
const RING_RADIUS = 42;

function ringPosition(deg: number): { left: string; top: string } {
  const rad = (deg * Math.PI) / 180;
  return {
    left: `${(50 + RING_RADIUS * Math.cos(rad)).toFixed(3)}%`,
    top: `${(50 + RING_RADIUS * Math.sin(rad)).toFixed(3)}%`,
  };
}

export function SimulationSection() {
  return (
    <section
      id="simulation"
      className="relative scroll-mt-24 overflow-hidden bg-navy-950"
    >
      <div
        aria-hidden="true"
        className="sunburst pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <SectionHeading
          dark
          eyebrow="СИМУЛЯЦИ"
          title="Бодит компанийн 12 сарын циклээр сурна"
        />

        {/* Desktop: circular cycle ring */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[680px] lg:block">
          {/* Dashed orbit through the node centers */}
          <div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full border-2 border-dashed border-gold/30"
          />

          {/* Clockwise flow arrows at the midpoint angles */}
          {cycleSteps.map((step, i) => {
            const deg = -90 + i * 40 + 20;
            const { left, top } = ringPosition(deg);
            return (
              <span
                key={`arrow-${step.en}`}
                aria-hidden="true"
                className="absolute text-gold/70"
                style={{
                  left,
                  top,
                  transform: `translate(-50%, -50%) rotate(${deg + 90}deg)`,
                }}
              >
                <ChevronRight className="size-4" />
              </span>
            );
          })}

          {/* The nine step nodes */}
          {cycleSteps.map((step, i) => {
            const { left, top } = ringPosition(-90 + i * 40);
            const Icon = step.icon;
            return (
              <div
                key={step.en}
                className="group absolute flex w-[130px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center"
                style={{ left, top }}
              >
                <span className="relative flex size-14 items-center justify-center rounded-full bg-navy-800 text-lg font-bold text-gold-bright ring-2 ring-gold transition-all duration-300 group-hover:ring-gold-bright group-hover:shadow-[0_0_20px_rgba(255,224,81,.35)]">
                  {i + 1}
                  <span className="absolute -right-1.5 -bottom-1.5 flex size-6 items-center justify-center rounded-full bg-navy-900 ring-1 ring-gold/60">
                    <Icon className="size-3.5 text-gold-bright" aria-hidden="true" />
                  </span>
                </span>
                <span className="max-w-[130px] text-center">
                  <span className="block text-xs leading-snug font-bold text-white sm:text-sm">
                    {step.mn}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-platinum/60">
                    {step.en}
                  </span>
                </span>
              </div>
            );
          })}

          {/* Center: circular photo in a gold double-ring frame */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40 p-2.5 shadow-[0_0_60px_rgba(212,175,55,.25)]">
            <BrandImage
              {...IMAGES.cycleCenter}
              scrim="duotone"
              className="size-[210px] rounded-full ring-2 ring-gold"
              sizes="210px"
            />
          </div>
        </div>

        {/* Mobile/tablet: banner photo + balanced 3×3 grid */}
        <div className="lg:hidden">
          <BrandImage
            {...IMAGES.cycleCenter}
            scrim="duotone"
            className="mb-8 h-44 w-full rounded-2xl ring-1 ring-gold/40 sm:h-56"
            sizes="100vw"
          />
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {cycleSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.en}
                  className="flex flex-col items-center gap-1.5 rounded-2xl bg-navy-800 p-3 text-center ring-1 ring-gold/20 sm:p-4"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold-bright ring-1 ring-gold">
                    {i + 1}
                  </span>
                  <Icon className="size-4 text-gold" aria-hidden="true" />
                  <span className="text-[11px] leading-tight font-bold text-white sm:text-sm">
                    {step.mn}
                  </span>
                  <span className="text-[9px] text-platinum/60 sm:text-[10px]">
                    {step.en}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5.6 — Job-ready pipeline */

const pipelineSteps: { name: string; desc: string }[] = [
  { name: "Foundation Accounting", desc: "НББ-ийн суурь мэдлэг" },
  { name: "IFRS Professional", desc: "СТОУС-ын гүнзгийрүүлсэн сургалт" },
  { name: "Tax Specialist", desc: "Татварын мэргэшүүлэх сургалт" },
  { name: "Simulation Exam", desc: "Бодит кейс дээрх шалгалт" },
  { name: "Internship", desc: "Дадлагын хөтөлбөр" },
  { name: "Employment Matching", desc: "Ажил олгогчтой холбогдох" },
];

const outcomes: string[] = [
  "Баримт бүртгэнэ",
  "ERP дээр ажиллана",
  "Тайлан гаргана",
  "Татвар тооцно",
  "Audit trail ойлгоно",
  "Job-ready болно",
];

export function PipelineSection() {
  return (
    <section>
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Карьерын зам"
          title="Сургалт → Симуляци → Үнэлгээ → Ажил"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pipelineSteps.map((step, i) => (
            <div
              key={step.name}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-gold/40 hover:shadow-md"
            >
              <span className="btn-gold flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-sm">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{step.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {outcomes.map((outcome) => (
            <span
              key={outcome}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <CheckCircle2
                className="size-5 text-gold-dark"
                aria-hidden="true"
              />
              {outcome}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5.7 — KPI section */

export function KpiSection() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="KPI"
          title="Өөрийн ахиц дэвшлийг датагаар хэмжинэ"
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {kpis.map((kpi) => (
            <div
              key={kpi.key}
              className="flex flex-col items-center gap-3 text-center"
            >
              <RingGauge
                value={kpi.value}
                suffix={kpi.suffix}
                size={104}
                strokeWidth={9}
                valueClassName="text-xl"
              />
              <p className="text-sm font-medium text-muted-foreground">
                {kpi.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
