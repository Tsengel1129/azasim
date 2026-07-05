"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Page } from "@/components/shell/page";
import { jobOffers, kpis } from "@/lib/mock-data";
import { Banknote, Briefcase, Building2, MapPin } from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

type RadarDatum = {
  label: string;
  value: number;
};

const radarData: RadarDatum[] = kpis.map((kpi) => ({
  label: kpi.label,
  value: kpi.value,
}));

const jobReadiness: number =
  kpis.find((kpi) => kpi.key === "jobReadiness")?.value ?? 0;

// SVG donut geometry
const RADIUS = 84;
const STROKE = 14;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ReadinessGauge({ value }: { value: number }) {
  const arc = (value / 100) * CIRCUMFERENCE;

  return (
    <div className="relative size-52 md:size-60">
      <svg
        viewBox="0 0 200 200"
        className="size-full -rotate-90"
        role="img"
        aria-label={`Job Readiness Index: ${value}%`}
      >
        {/* Muted track */}
        <circle
          cx="100"
          cy="100"
          r={RADIUS}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={STROKE}
        />
        {/* Gold progress arc */}
        <circle
          cx="100"
          cy="100"
          r={RADIUS}
          fill="none"
          stroke="var(--gold)"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${arc} ${CIRCUMFERENCE}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-5xl font-bold tracking-tight text-primary md:text-6xl">
          {value}%
        </span>
        <span className="mt-1 max-w-32 text-xs font-medium text-muted-foreground">
          Job Readiness Index
        </span>
      </div>
    </div>
  );
}

export default function CareerPage() {
  return (
    <Page
      title="Career Score"
      subtitle="Job Readiness Index ба ажлын байрны саналууд"
    >
      {/* Hero row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Circular gauge card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="size-4 text-accent" aria-hidden="true" />
              Job Readiness Index
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-center gap-6">
            <ReadinessGauge value={jobReadiness} />
            <div className="w-full space-y-4">
              <div className="gold-divider" />
              <p className="text-center text-sm text-muted-foreground">
                Таны бэлэн байдал ажил олгогчдын шаардлагын {jobReadiness}%-д
                хүрсэн байна
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Radar chart card */}
        <Card>
          <CardHeader>
            <CardTitle>Ур чадварын зураглал</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="72%">
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis
                    dataKey="label"
                    tick={{ fill: "#59627A", fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    domain={[0, 100]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="Оноо"
                    dataKey="value"
                    stroke="#0A1024"
                    strokeWidth={2}
                    fill="#D4AF37"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Job offers */}
      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Ажлын байрны санал
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Таны Career Score-д тохирсон ажил олгогчид
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {jobOffers.map((offer) => (
            <Card key={offer.id} className="gap-4">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Building2 className="size-5" aria-hidden="true" />
                  </div>
                  <Badge className="bg-accent text-accent-foreground">
                    {offer.match}% тохирол
                  </Badge>
                </div>
                <CardTitle className="mt-2 text-base">
                  {offer.position}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{offer.company}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{offer.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Banknote
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{offer.salary}</span>
                  </div>
                </div>
                <Button variant="outline" className="mt-auto w-full">
                  Дэлгэрэнгүй
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </Page>
  );
}
