import Link from "next/link";
import {
  GraduationCap,
  MessagesSquare,
  MonitorPlay,
  Quote,
  UserCheck,
} from "lucide-react";

import { BrandImage } from "@/components/brand-image";
import { IMAGES } from "@/lib/images";

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow?: string;
  title: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold tracking-widest text-accent-dark uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      <div className="gold-divider mx-auto mt-4 w-24" aria-hidden="true" />
    </div>
  );
}

/* 5.8 — Audience bento grid */

const audienceCards: {
  title: string;
  sub: string;
  image: { src: string; alt: string };
  /** Grid placement classes per card — asymmetric bento on lg. */
  span: string;
  /** object-position bias so faces survive wide crops. */
  imgClassName?: string;
}[] = [
  {
    title: "Оюутнууд",
    sub: "Мэргэжлээ эзэмшиж буй ирээдүйн нягтлангууд",
    image: IMAGES.bentoStudents,
    span: "lg:row-span-2",
  },
  {
    title: "Нягтлан бодогчид",
    sub: "Ур чадвараа ахиулах мэргэжилтнүүд",
    image: IMAGES.bentoAccountant,
    span: "lg:col-span-2",
  },
  {
    title: "Санхүүчид ба зөвлөхүүд",
    sub: "ТМЗ, аудитын чиглэлийн мэргэжилтнүүд",
    image: IMAGES.bentoFinance,
    span: "",
    imgClassName: "object-[50%_22%]",
  },
  {
    title: "Бизнесийн эзэд",
    sub: "Санхүүгээ өөрөө ойлгохыг хүсэгчид",
    image: IMAGES.bentoOwner,
    span: "lg:col-span-2",
    imgClassName: "object-[50%_30%]",
  },
];

function AudiencePhotoCard({
  title,
  sub,
  image,
  span,
  imgClassName,
}: (typeof audienceCards)[number]) {
  return (
    <div
      className={`relative min-h-60 overflow-hidden rounded-3xl shadow-md shadow-navy-950/10 ${span}`}
    >
      <BrandImage
        {...image}
        scrim="dark-bottom"
        hoverZoom
        className="absolute inset-0 rounded-3xl"
        imgClassName={imgClassName}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />
      {/* pointer-events-none: пойнтер зургийн hover-zoom-д хүрдэг байх */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 p-5 md:p-6">
        <h3 className="text-lg font-bold text-white md:text-xl">{title}</h3>
        <p className="mt-1 text-sm font-medium text-gold-bright">{sub}</p>
      </div>
    </div>
  );
}

export function AudienceSection() {
  return (
    <section id="audience" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Зорилтот хэрэглэгчид"
          title="Хэн зориулагдсан бэ?"
        />
        {/* Bento: lg дээр 4 баганат тэгш бус байрлал — нэг өндөр карт + өргөн картууд + navy stat */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
          <AudiencePhotoCard {...audienceCards[0]} />
          <AudiencePhotoCard {...audienceCards[1]} />

          {/* Navy stat card — calendar photo behind a heavy scrim */}
          <div className="relative flex min-h-60 flex-col justify-between overflow-hidden rounded-3xl bg-navy-900 p-6 shadow-md shadow-navy-950/20 ring-1 ring-gold/30 sm:col-span-2 lg:col-span-1">
            <BrandImage
              {...IMAGES.bentoCycle}
              scrim="dark-full"
              hoverZoom
              className="absolute inset-0 rounded-3xl"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
            <div
              className="sunburst pointer-events-none absolute inset-0"
              aria-hidden="true"
            />
            <p className="pointer-events-none relative text-sm font-semibold tracking-widest text-platinum uppercase">
              Симуляцийн цикл
            </p>
            <div className="pointer-events-none relative">
              <p className="text-5xl font-extrabold tracking-tight text-gold-bright">
                12 сар
              </p>
              <p className="mt-2 text-sm leading-relaxed text-platinum">
                Бодит компанийн санхүүгийн бүтэн жилийн циклийг эхнээс нь
                дуустал туулна
              </p>
            </div>
          </div>

          <AudiencePhotoCard {...audienceCards[2]} />
          <AudiencePhotoCard {...audienceCards[3]} />
        </div>
      </div>
    </section>
  );
}

/* 5.9 — Monthly training band (dark) */

const trainingChips: { icon: typeof MonitorPlay; label: string }[] = [
  { icon: MonitorPlay, label: "Онлайн вебинар" },
  { icon: MessagesSquare, label: "Кейс хэлэлцүүлэг" },
  { icon: UserCheck, label: "Мэргэжилтний зөвлөгөө" },
  { icon: GraduationCap, label: "Сертификатын бэлтгэл" },
];

export function TrainingBand() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="sunburst absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <BrandImage
          {...IMAGES.trainingBand}
          scrim="dark-bottom"
          hoverZoom
          className="aspect-[4/3] rounded-3xl shadow-2xl shadow-navy-950/60 ring-1 ring-gold/30"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div>
          <p className="text-sm font-semibold tracking-widest text-brand-cyan uppercase">
            Хамт олон
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-gold-bright md:text-4xl">
            Сар бүр лекц, семинар, кейс хэлэлцүүлэг
          </h2>
          <div className="gold-divider mt-5 w-24" aria-hidden="true" />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-platinum md:text-lg">
            Мэргэжлийн багш, туршлагатай нягтлан бодогчидтой хамт бодит кейс
            дээр ажиллаж, асуултаа шууд асууж хариултаа авна.
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-platinum/80">
            Суралцагчдын хамт олонд нэгдэж, туршлагаа хуваалцан хамтдаа өсөх
            боломж.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {trainingChips.map((chip) => {
              const Icon = chip.icon;
              return (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy-800/80 px-4 py-2 text-sm font-medium text-platinum"
                >
                  <Icon className="size-4 text-gold-bright" aria-hidden="true" />
                  {chip.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5.10 — Testimonials */

// NOTE: Fictional placeholder testimonials — бодит хэрэглэгчийн сэтгэгдлээр
// солих шаардлагатай (нэр, албан тушаал, зураг бүгд зохиомол).
const testimonials: {
  quote: string;
  name: string;
  role: string;
  image: { src: string; alt: string };
}[] = [
  {
    quote:
      "НӨАТ-ын тайлангаа симуляци дээр олон дахин бөглөж үзсэн маань бодит ажилд орсны дараа асар их тус болсон. Онол уншихаас илүү гар дээрээ хийж сурдаг нь хамгийн том давуу тал.",
    name: "Д. Энхжин",
    role: "Ахлах нягтлан бодогч",
    image: IMAGES.face2,
  },
  {
    quote:
      "Financial Workbook-ийн дасгалууд бодит баримт, бодит гүйлгээн дээр суурилдаг тул клиентийнхээ татварын асуултад итгэлтэй хариулдаг болсон.",
    name: "Б. Тэмүүлэн",
    role: "Татварын зөвлөх",
    image: IMAGES.face1,
  },
  {
    quote:
      "Багийнхаа шинэ ажилтнуудыг AZA Sim-ээр дадлагажуулдаг. Сарын хаалт, тайлан гаргалтад шууд орох чадвартай, жинхэнэ job-ready мэргэжилтэн болгодог.",
    name: "С. Ганбат",
    role: "Санхүүгийн менежер",
    image: IMAGES.face3,
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Сэтгэгдэл"
          title="Суралцагчдын сэтгэгдэл"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-border bg-background p-6 shadow-sm transition-shadow hover:shadow-md md:p-7"
            >
              <Quote
                className="size-7 rotate-180 text-gold"
                aria-hidden="true"
              />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground md:text-base">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <BrandImage
                  {...t.image}
                  scrim="none"
                  className="size-14 shrink-0 rounded-full ring-2 ring-gold/50"
                  sizes="56px"
                />
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5.11 — Final CTA band (full-bleed photo) */

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <BrandImage
        {...IMAGES.ctaBand}
        scrim="dark-full"
        className="absolute inset-0 rounded-none"
        sizes="100vw"
      />
      <div className="sunburst pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 py-20 text-center md:px-6 md:py-28">
        <h2 className="text-3xl font-extrabold tracking-tight text-gold-bright md:text-5xl">
          Өнөөдрөөс дадлагаа эхлүүл
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-platinum">
          Бодит орчинд бүртгэл, татвар, тайлангаа хийж сур
        </p>
        <div className="mt-8">
          <Link
            href="/login"
            className="btn-gold inline-flex h-12 items-center justify-center rounded-xl px-10 text-base shadow-lg shadow-navy-950/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            Нэвтрэх
          </Link>
        </div>
      </div>
    </section>
  );
}
