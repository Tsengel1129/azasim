import type { CSSProperties } from "react";
import Link from "next/link";

import { BrandImage } from "@/components/brand-image";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/images";
import { formatMNT, incomeStatement } from "@/lib/mock-data";
import { RingGauge } from "./ring-gauge";

const chartBars: number[] = [42, 68, 55, 82, 60, 92, 74];

// RingGauge reads --border / --accent for its strokes; re-map them so the
// gauge renders gold-on-navy inside the dark preview card.
const darkGaugeVars = {
  "--border": "rgba(255,255,255,0.14)",
  "--accent": "var(--gold-bright)",
} as CSSProperties;

// Static, stylized "product screenshot" built purely from divs + one SVG ring,
// re-themed dark, with a real photo card layered over the bottom-left corner.
function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Gold + cyan glow behind the window */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-gold-bright/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -top-10 right-4 size-40 rounded-full bg-brand-cyan/10 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-navy-800 shadow-2xl ring-1 ring-white/5">
        {/* Window chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-navy-900 px-4 py-3">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-white/15" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-gold/70" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-brand-cyan/60" />
          <div aria-hidden="true" className="ml-3 h-2 w-28 rounded-full bg-white/10" />
          <div
            aria-hidden="true"
            className="ml-auto h-5 w-16 rounded-full bg-gold/15 ring-1 ring-gold/40"
          />
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-5 sm:p-5">
          {/* Progress ring tile */}
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-navy-900 p-4 sm:col-span-2">
            <div style={darkGaugeVars}>
              <RingGauge
                value={78}
                size={92}
                strokeWidth={9}
                valueClassName="text-xl text-gold-bright"
              />
            </div>
            <p className="text-[11px] font-medium text-platinum/80">
              Simulation Score
            </p>
          </div>

          {/* Gold/cyan bar chart + skeleton rows */}
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-navy-900 p-4 sm:col-span-3">
            <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
              {chartBars.map((height, i) => (
                <div
                  key={`bar-${i}`}
                  className={
                    i === chartBars.length - 2
                      ? "flex-1 rounded-t-sm bg-brand-cyan/80"
                      : "flex-1 rounded-t-sm bg-gold-bright/85"
                  }
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="space-y-2" aria-hidden="true">
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-4/5 rounded-full bg-white/10" />
              <div className="h-2 w-3/5 rounded-full bg-white/10" />
            </div>
          </div>

          {/* Mini stat tiles */}
          <div className="rounded-xl border border-white/10 bg-navy-900 p-4 sm:col-span-3">
            <p className="text-[11px] text-platinum/70">Борлуулалтын орлого</p>
            <p className="mt-1 text-base font-bold text-white">
              {formatMNT(incomeStatement.revenue[0].amount)}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10" aria-hidden="true">
              <div className="h-1.5 w-3/4 rounded-full bg-gold-bright" />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-navy-900 p-4 sm:col-span-2">
            <p className="text-[11px] text-platinum/70">Тайлангийн гүйцэтгэл</p>
            <p className="mt-1 text-base font-bold text-white">80%</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10" aria-hidden="true">
              <div className="h-1.5 w-4/5 rounded-full bg-brand-cyan/70" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating real-photo card, overlapping the mock (≥sm only) */}
      <BrandImage
        {...IMAGES.heroTeam}
        hoverZoom
        className="absolute -bottom-12 -left-6 z-10 hidden aspect-[4/3] w-52 -rotate-2 shadow-2xl ring-2 ring-gold/50 sm:block md:w-60 lg:-left-10"
      />
      {/* Mobile: stack the photo below instead of overlapping */}
      <BrandImage
        {...IMAGES.heroTeam}
        hoverZoom
        className="mt-6 aspect-video w-full shadow-2xl ring-2 ring-gold/40 sm:hidden"
      />
    </div>
  );
}

export function LandingHero() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      {/* Logo-inspired sunburst glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sunburst" />

      {/* Decorative circle motifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full border border-gold/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 size-72 rounded-full border border-gold/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 size-96 rounded-full border border-brand-cyan/10"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-semibold text-gold-bright">
            <span aria-hidden="true" className="size-2 rounded-full bg-gold-bright" />
            Алтанзаяа Академи
          </p>
          <h1 className="mt-6 bg-gradient-to-b from-gold-bright to-gold bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
            AZA Sim
          </h1>
          <p className="mt-3 text-xl font-semibold tracking-wide text-platinum md:text-2xl">
            Learn. Practice. Certify.
          </p>
          <p className="mt-2 text-sm font-semibold tracking-wide text-gold-bright md:text-base">
            Алтан Боломж. Гэрэлт Ирээдүй. Тасралтгүй Өсөлт.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-platinum/90">
            Бодит ажлын орчинд суурилсан нягтлан бодох бүртгэл, татварын
            симуляцийн платформ
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="gold-divider w-10 shrink-0" aria-hidden="true" />
            <p className="font-medium text-white/90 italic">
              Суралцангаа хийх — Хийнгээ суралцах
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="btn-gold">
              <Link href="/login">Нэвтрэх</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-transparent text-white shadow-none hover:bg-white/10 hover:text-white"
            >
              <a href="#features">Танилцуулга үзэх</a>
            </Button>
          </div>

          {/* Full emblem lockup — dark PNG background merges into the band */}
          <div className="mt-12 hidden md:block">
            <Logo
              variant="emblem"
              emblemWidth={340}
              priority
              className="opacity-90 mix-blend-screen"
            />
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
