"use client";

import { useState, type ComponentType } from "react";
import { BookOpen, CheckCircle2, Clock, GraduationCap, Play, TrendingUp } from "lucide-react";

import { courses, type Course } from "@/lib/mock-data";
import { IMAGES } from "@/lib/images";
import { BrandImage } from "@/components/brand-image";
import { Page } from "@/components/shell/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";

type StatItem = {
  label: string;
  value: string;
  icon: ComponentType<{ className?: string }>;
};

const courseThumbs: Record<string, { src: string; alt: string }> = {
  "СТОУС-ын хэрэглээ": IMAGES.courseDesk2,
  "Татварын бүртгэл I": IMAGES.courseDesk1,
  "Татварын бүртгэл II": IMAGES.bentoAccountant,
  "Аудит ба дотоод хяналт": IMAGES.trainingBand,
};

export default function LearningPage() {
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  const totalCourses: number = courses.length;
  const averageProgress: number = Math.round(
    courses.reduce((sum, c) => sum + c.progress, 0) / courses.length
  );
  const completedCount: number = courses.filter((c) => c.progress === 100).length;

  const stats: StatItem[] = [
    { label: "Нийт сургалт", value: String(totalCourses), icon: GraduationCap },
    { label: "Дундаж ахиц", value: `${averageProgress}%`, icon: TrendingUp },
    { label: "Дууссан сургалт", value: String(completedCount), icon: CheckCircle2 },
  ];

  return (
    <Page title="My Learning" subtitle="Видео хичээл, материалууд">
      {/* Summary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="rounded-2xl py-4">
            <CardContent className="flex items-center gap-4 px-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary ring-1 ring-gold/40">
                <stat.icon className="size-5 text-primary" />
              </span>
              <div>
                <p className="text-2xl font-bold tracking-tight text-gold-dark">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="gold-divider my-6" />

      {/* Course grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {courses.map((course) => {
          const isCompleted = course.progress === 100;
          return (
            <Card key={course.id} className="group gap-0 overflow-hidden rounded-2xl py-0">
              {/* Real photo thumbnail */}
              <div className="relative aspect-video w-full">
                <BrandImage
                  {...(courseThumbs[course.title] ?? IMAGES.courseDesk1)}
                  className="absolute inset-0 rounded-none"
                  scrim="dark-bottom"
                  hoverZoom
                />
                <button
                  type="button"
                  aria-label={`${course.title} — тоглуулах`}
                  onClick={() => setActiveCourse(course)}
                  className="absolute inset-0 z-10 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-16 items-center justify-center rounded-full border-2 border-gold-bright/60 transition-transform duration-200 group-hover:scale-105">
                    <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg">
                      <Play className="ml-0.5 size-5 fill-current" />
                    </span>
                  </span>
                </button>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 pt-10">
                  <h3 className="text-base font-semibold text-white md:text-lg">
                    {course.title}
                  </h3>
                </div>
              </div>

              <CardContent className="flex flex-col gap-4 p-5">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="size-4 text-gold-dark" />
                    {course.lessons} хичээл
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4 text-gold-dark" />
                    {course.duration}
                  </span>
                </div>

                {/* Progress */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      Ахиц
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      {course.progress}%
                    </span>
                  </div>
                  <Progress
                    value={course.progress}
                    className="h-2 bg-secondary [&>[data-slot=progress-indicator]]:bg-gold"
                  />
                </div>

                {/* Action */}
                <div className="flex items-center justify-between gap-3">
                  {isCompleted ? (
                    <Badge className="bg-success text-success-foreground">
                      Дууссан ✓
                    </Badge>
                  ) : (
                    <span aria-hidden className="min-w-0" />
                  )}
                  <Button
                    variant={isCompleted ? "outline" : "default"}
                    onClick={() => setActiveCourse(course)}
                  >
                    <Play className="size-4" />
                    Үргэлжлүүлэх
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Player modal (non-functional demo) */}
      <Dialog
        open={activeCourse !== null}
        onOpenChange={(open) => {
          if (!open) setActiveCourse(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{activeCourse?.title}</DialogTitle>
            {activeCourse && (
              <DialogDescription>
                {activeCourse.lessons} хичээл · {activeCourse.duration}
              </DialogDescription>
            )}
          </DialogHeader>
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg bg-navy-950">
            <span className="flex size-14 items-center justify-center rounded-full border-2 border-gold-bright/60">
              <Play className="ml-0.5 size-6 fill-current text-gold-bright" />
            </span>
            <p className="px-6 text-center text-sm text-platinum/80">
              Демо хувилбарт видео тоглуулагч идэвхгүй
            </p>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Хаах</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Page>
  );
}
