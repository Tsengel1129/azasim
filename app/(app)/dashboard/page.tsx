import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardCheck,
  Database,
  FileText,
  Gauge,
  GraduationCap,
  Percent,
  PlayCircle,
} from "lucide-react";

import { BrandImage } from "@/components/brand-image";
import { Page } from "@/components/shell/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { IMAGES } from "@/lib/images";
import {
  kpis,
  mockUser,
  moduleLinks,
  recentActivity,
  type KpiKey,
} from "@/lib/mock-data";

const kpiIcons: Record<KpiKey, LucideIcon> = {
  simulation: Gauge,
  ifrs: BookOpen,
  taxAccuracy: Percent,
  reportingAccuracy: ClipboardCheck,
  erpSkills: Database,
  jobReadiness: Briefcase,
};

const moduleIcons: Record<string, LucideIcon> = {
  "/learning": GraduationCap,
  "/simulation": PlayCircle,
  "/erp": Database,
  "/tax-lab": Calculator,
  "/reports": FileText,
  "/certification": Award,
  "/career": Briefcase,
};

export default function DashboardPage() {
  return (
    <Page>
      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-lg">
        <div aria-hidden className="sunburst pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full border border-gold/20"
        />
        <div className="relative flex flex-col gap-8 p-6 md:flex-row md:items-center md:p-8">
          <div className="flex-1">
            <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Сайн уу,{" "}
              <span className="text-gold-bright">{mockUser.firstName}</span>{" "}
              <span aria-hidden>👋</span>
            </h1>
            <p className="mt-2 text-sm text-platinum md:text-base">
              Өнөөдрийн ахиц дэвшлээ үргэлжлүүлээрэй
            </p>
            <Link
              href="/simulation"
              className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm shadow-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-gold/50"
            >
              Үргэлжлүүлэх
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative hidden w-72 shrink-0 md:block lg:w-80">
            <div
              aria-hidden
              className="absolute -top-2.5 -right-2.5 h-full w-full rounded-2xl border border-gold/40"
            />
            <BrandImage
              {...IMAGES.dashboardBanner}
              priority
              className="relative aspect-[16/10] rounded-2xl ring-1 ring-gold/30"
              sizes="(max-width: 1024px) 288px, 320px"
            />
          </div>
        </div>
      </section>

      {/* Overall progress */}
      <Card className="mt-6 gap-0 py-5">
        <CardContent className="px-5 md:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-foreground">
              Ахиц дэвшил: {mockUser.progress}%
            </p>
            <span className="text-xs text-muted-foreground">
              12 сарын симуляцийн мөчлөг
            </span>
          </div>
          <Progress
            value={mockUser.progress}
            className="mt-3 h-2.5 bg-secondary [&_[data-slot=progress-indicator]]:bg-gold"
          />
        </CardContent>
      </Card>

      {/* KPI stat cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        {kpis.map((kpi) => {
          const Icon = kpiIcons[kpi.key];
          return (
            <Card key={kpi.key} className="gap-0 py-5">
              <CardContent className="px-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {kpi.label}
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark ring-1 ring-gold/30">
                    <Icon className="size-4" />
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {kpi.value}
                  {kpi.suffix === "%" ? "%" : ""}
                </p>
                <div className="gold-divider mt-3 w-12" />
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Continue card + recent activity */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-navy-900 to-navy-950 text-primary-foreground">
          <div aria-hidden className="sunburst pointer-events-none absolute inset-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full border border-white/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full border border-gold/30"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full border border-white/10"
          />
          <CardContent className="relative flex h-full flex-col justify-between gap-8 px-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-gold/40 bg-gold/15 text-gold-bright">
                  Идэвхтэй симуляци
                </Badge>
                <Badge className="border-white/15 bg-white/10 text-platinum">
                  7-р сар
                </Badge>
              </div>
              <h2 className="mt-4 text-xl font-bold tracking-tight text-white md:text-2xl">
                ААНОАТ-ын тайлангийн кейс
              </h2>
              <p className="mt-2 max-w-md text-sm text-platinum">
                Таны сүүлд хийсэн ажил хадгалагдсан — тасалсан газраасаа
                үргэлжлүүлээрэй.
              </p>
            </div>
            <div>
              <Button asChild className="btn-gold border-0">
                <Link href="/simulation">
                  Үргэлжлүүлэх
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="gap-4">
          <CardHeader>
            <CardTitle className="text-base">Сүүлийн үйл ажиллагаа</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {recentActivity.map((activity) => (
                <li
                  key={activity.id}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 size-2 shrink-0 rounded-full bg-gold"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug text-foreground">
                      {activity.text}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{activity.module}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Module quick links */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Модулиуд
        </h2>
        <div className="gold-divider mt-2 w-16" />
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {moduleLinks.map((module) => {
            const Icon = moduleIcons[module.href] ?? BookOpen;
            return (
              <Link
                key={module.href}
                href={module.href}
                className="group rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <Card className="h-full gap-0 py-5 transition-all group-hover:-translate-y-0.5 group-hover:border-gold/50 group-hover:shadow-md">
                  <CardContent className="px-5">
                    <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary ring-1 ring-border transition-colors group-hover:bg-gold/15 group-hover:text-gold-dark group-hover:ring-gold/40">
                      <Icon className="size-5" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      {module.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {module.desc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </Page>
  );
}
