import {
  Award,
  CalendarDays,
  CheckCircle2,
  Lock,
  Medal,
  Trophy,
} from "lucide-react";

import { LogoMark } from "@/components/logo";
import { Page } from "@/components/shell/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockUser } from "@/lib/mock-data";

const CERT_DATE: string = "2026-03-15";
const CERT_NUMBER: string = "AZA-P-2026-0412";
const PROFESSIONAL_PROGRESS: number = 74;

export default function CertificationPage() {
  return (
    <Page title="My Certification" subtitle="Гэрчилгээ ба шалгалтын үр дүн">
      {/* Three level cards */}
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {/* 1. Practitioner — earned */}
        <Card className="relative gap-4 overflow-hidden border-accent/50 bg-gradient-to-b from-success/5 via-card to-card">
          <div className="gold-divider absolute inset-x-0 top-0" />
          <CardHeader className="gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex size-11 items-center justify-center rounded-full bg-success/10 text-success ring-1 ring-success/30">
                <Award className="size-5" />
              </div>
              <Badge className="bg-success text-success-foreground">
                <CheckCircle2 />
                Олгогдсон ✓
              </Badge>
            </div>
            <CardTitle className="text-lg">Practitioner</CardTitle>
            <CardDescription>Анхан шатны түвшин</CardDescription>
          </CardHeader>
          <CardContent className="mt-auto space-y-1.5">
            <p className="flex items-center gap-2 text-sm text-foreground">
              <CalendarDays className="size-4 text-accent-dark" />
              {CERT_DATE}
            </p>
            <p className="text-xs text-muted-foreground">
              Гэрчилгээний дугаар: {CERT_NUMBER}
            </p>
          </CardContent>
        </Card>

        {/* 2. Professional — in progress */}
        <Card className="gap-4 border-accent/40">
          <CardHeader className="gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex size-11 items-center justify-center rounded-full bg-accent/10 text-accent-dark ring-1 ring-accent/40">
                <Medal className="size-5" />
              </div>
              <Badge
                variant="outline"
                className="border-accent/50 text-accent-dark"
              >
                {PROFESSIONAL_PROGRESS}%
              </Badge>
            </div>
            <CardTitle className="text-lg">Professional</CardTitle>
            <CardDescription>
              Шалгалт өгөхөд бэлэн — {PROFESSIONAL_PROGRESS}%
            </CardDescription>
          </CardHeader>
          <CardContent className="mt-auto space-y-4">
            <Progress
              value={PROFESSIONAL_PROGRESS}
              className="bg-accent/20 [&_[data-slot=progress-indicator]]:bg-accent"
            />
            <div className="space-y-1.5">
              <Button variant="outline" disabled className="w-full">
                Шалгалт өгөх
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Демо хувилбарт идэвхгүй
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 3. Expert — locked */}
        <Card className="gap-4 border-dashed bg-muted/40 opacity-80">
          <CardHeader className="gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
                <Trophy className="size-5" />
              </div>
              <Badge variant="secondary" className="text-muted-foreground">
                <Lock />
                Түгжээтэй 🔒
              </Badge>
            </div>
            <CardTitle className="text-lg text-muted-foreground">
              Expert
            </CardTitle>
            <CardDescription>Ахисан шатны түвшин</CardDescription>
          </CardHeader>
          <CardContent className="mt-auto">
            <p className="flex items-start gap-2 text-xs text-muted-foreground">
              <Lock className="mt-0.5 size-3.5 shrink-0" />
              Professional түвшинг дуусгасны дараа нээгдэнэ
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Certificate preview */}
      <section className="mt-10">
        <div className="mb-5 flex items-center gap-4">
          <h2 className="shrink-0 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Гэрчилгээний урьдчилсан харагдац
          </h2>
          <div className="gold-divider flex-1" />
        </div>

        <Card className="mx-auto max-w-4xl gap-0 border-2 border-accent bg-background p-2 shadow-md md:p-3">
          {/* inner line of the double gold border */}
          <div className="rounded-lg border border-accent/60 px-6 py-10 text-center md:px-16 md:py-14">
            <LogoMark className="mx-auto" />

            <p className="mt-5 text-[11px] font-semibold tracking-[0.35em] text-accent-dark uppercase">
              AZA Sim
            </p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight text-primary md:text-4xl">
              Гэрчилгээ
            </h3>
            <div className="gold-divider mx-auto mt-5 w-40" />

            <p className="mt-8 text-base text-muted-foreground md:text-lg">
              Энэхүү гэрчилгээг{" "}
              <span className="text-xl font-semibold text-foreground md:text-2xl">
                {mockUser.name}
              </span>
              -д олгов
            </p>

            <p className="mt-4 text-lg font-medium text-primary">
              AZA Sim — Practitioner түвшин
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Олгосон огноо: {CERT_DATE}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Гэрчилгээний дугаар: {CERT_NUMBER}
            </p>

            <div className="mt-12 flex flex-col-reverse items-center gap-8 sm:flex-row sm:items-end sm:justify-between">
              {/* Fake signature */}
              <div className="text-center">
                <div className="mx-auto w-48 border-b border-foreground/40" />
                <p className="mt-2 text-sm font-medium text-foreground">
                  Алтанзаяа Академи
                </p>
              </div>

              {/* Gold seal */}
              <div
                className="relative flex size-24 shrink-0 items-center justify-center rounded-full border-4 border-double border-accent bg-accent/10 text-accent-dark shadow-inner"
                aria-hidden="true"
              >
                <div className="absolute inset-1.5 rounded-full border border-accent/60" />
                <div className="text-center leading-tight">
                  <span className="block text-sm font-extrabold tracking-[0.2em]">
                    AZA
                  </span>
                  <span className="block text-[9px] font-medium tracking-widest">
                    SIM · 2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </Page>
  );
}
