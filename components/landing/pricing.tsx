import Link from "next/link";
import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMNT } from "@/lib/mock-data";

type Tier = {
  name: string;
  desc: string;
  price: number | null;
  features: string[];
  highlighted?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    desc: "Видео + Материал",
    price: 49_000,
    features: [
      "Бүх видео хичээлүүд",
      "Хичээлийн материал татах",
      "Сар бүр шинэ контент",
    ],
  },
  {
    name: "Professional",
    desc: "Видео + Simulation",
    price: 99_000,
    highlighted: true,
    features: [
      "Starter багцын бүх боломж",
      "12 сарын симуляцийн орчин",
      "KPI хяналтын самбар",
      "Сертификатын шалгалт",
    ],
  },
  {
    name: "Tax Consultant Track",
    desc: "Simulation + ERP + Assessment",
    price: 149_000,
    features: [
      "Professional багцын бүх боломж",
      "ERP практик орчин",
      "Татварын кейсийн сан",
      "Мэргэжлийн үнэлгээ",
    ],
  },
  {
    name: "Corporate",
    desc: "Байгууллагын ажилтны хөгжүүлэлт",
    price: null,
    features: [
      "Багийн гишүүдийн нэгдсэн эрх",
      "Ахицын нэгдсэн тайлан",
      "Захиалгат сургалтын хөтөлбөр",
      "Тусгай зөвлөх менежер",
    ],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="mb-2 text-sm font-semibold tracking-widest text-gold-dark uppercase">
            Үнэ
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900 md:text-4xl">
            Өөрт тохирсон багцаа сонгоорой
          </h2>
          <div className="gold-divider mx-auto mt-4 w-24" aria-hidden="true" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "relative h-full gap-4 rounded-2xl bg-card shadow-sm",
                tier.highlighted &&
                  "border-2 border-gold shadow-lg shadow-gold/15"
              )}
            >
              {tier.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold px-3 font-semibold text-navy-950">
                  Түгээмэл сонголт
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-lg text-navy-900">
                  {tier.name}
                </CardTitle>
                <CardDescription>{tier.desc}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-5">
                <div>
                  {tier.price !== null ? (
                    <p className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold tracking-tight text-navy-900">
                        {formatMNT(tier.price)}
                      </span>
                      <span className="text-sm text-muted-foreground">/сар</span>
                    </p>
                  ) : (
                    <p className="text-xl font-bold text-navy-900">
                      Үнийн санал авах
                    </p>
                  )}
                </div>
                <ul className="space-y-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto">
                <Button
                  asChild
                  variant={tier.highlighted ? "default" : "outline"}
                  className={cn(
                    "w-full",
                    tier.highlighted
                      ? "btn-gold border-0"
                      : "border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-primary-foreground"
                  )}
                >
                  <Link href="/login">Эхлэх</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
