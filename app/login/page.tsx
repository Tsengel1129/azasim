"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { BrandImage } from "@/components/brand-image";
import { IMAGES } from "@/lib/images";
import { login } from "@/lib/session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();

  // Fake auth: any click on Нэвтрэх logs in — no validation whatsoever.
  function handleLogin(e?: React.FormEvent) {
    e?.preventDefault();
    login();
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* ЗҮҮН — брэнд самбар (зөвхөн том дэлгэцэд) */}
      <aside className="relative hidden w-[55%] overflow-hidden bg-navy-950 lg:flex">
        <div className="sunburst pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 flex w-full flex-col items-center justify-center gap-8 px-12 py-16">
          <Link href="/" className="inline-flex" aria-label="Нүүр хуудас руу буцах">
            <Logo variant="emblem" emblemWidth={320} priority />
          </Link>

          <p className="max-w-md text-center text-lg font-semibold tracking-wide text-gold-bright">
            «Алтан Боломж. Гэрэлт Ирээдүй. Тасралтгүй Өсөлт.»
          </p>

          <div className="gold-divider w-24" aria-hidden="true" />

          <div className="relative w-full max-w-md">
            <BrandImage
              {...IMAGES.loginPanel}
              priority
              scrim="duotone"
              className="aspect-[4/3] w-full rounded-3xl shadow-2xl ring-1 ring-gold/25"
              sizes="(max-width: 1024px) 0px, 40vw"
            />
            <div className="absolute -bottom-5 left-6 right-6 flex items-center gap-3 rounded-2xl bg-navy-900/95 px-5 py-3.5 shadow-xl ring-1 ring-gold/30 backdrop-blur">
              <span
                className="size-2 shrink-0 rounded-full bg-brand-cyan shadow-[0_0_10px_var(--brand-cyan)]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-platinum">
                Бодит ажлын орчинд суурилсан симуляци
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* БАРУУН — нэвтрэх хэсэг */}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* Жижиг дэлгэцэд зүүн самбар нуугдах тул авсаархан лого */}
          <div className="mb-6 flex justify-center lg:hidden">
            <Link href="/" className="inline-flex" aria-label="Нүүр хуудас руу буцах">
              <Logo variant="full" />
            </Link>
          </div>

          <div className="rounded-3xl bg-card p-8 shadow-xl ring-1 ring-navy-900/5 sm:p-10">
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Тавтай морил
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Алтанзаяа Академи — симуляцийн платформ
              </p>
            </div>

            <form onSubmit={handleLogin} noValidate className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">И-мэйл</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tanii@email.mn"
                  autoComplete="off"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Нууц үг</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="off"
                />
              </div>
              <Button type="submit" className="btn-gold w-full">
                Нэвтрэх
              </Button>
              <div className="text-center text-sm text-muted-foreground">
                Шинэ хэрэглэгч үү?{" "}
                <button
                  type="button"
                  onClick={() => handleLogin()}
                  className="font-semibold text-gold-dark underline-offset-4 hover:text-gold hover:underline"
                >
                  Бүртгүүлэх
                </button>
              </div>
            </form>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Демо хувилбар — ямар ч утга оруулалгүй нэвтэрч болно.
          </p>
        </div>
      </main>
    </div>
  );
}
