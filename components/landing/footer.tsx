import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/logo";

const quickLinks = [
  { label: "Боломжууд", href: "/#features" },
  { label: "Симуляци", href: "/#simulation" },
  { label: "Үнэ", href: "/#pricing" },
  { label: "Нэвтрэх", href: "/login" },
];

export function LandingFooter() {
  return (
    <footer className="bg-navy-950 text-platinum">
      <div className="gold-divider" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col items-start gap-4 md:col-span-2 lg:col-span-1">
            <Logo variant="emblem" emblemWidth={240} />
            <p className="text-sm font-semibold tracking-wide text-gold-bright">
              Алтан Боломж. Гэрэлт Ирээдүй. Тасралтгүй Өсөлт.
            </p>
            <div className="space-y-1 text-xs leading-relaxed text-platinum/60">
              <p>
                Future Tax Consultant &amp; Professional Accountant Simulation
                Platform
              </p>
              <p>From Learning Accounting to Practicing Accounting</p>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Холбоосууд">
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-gold uppercase">
              Холбоосууд
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-platinum/80 transition-colors hover:text-gold-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-gold uppercase">
              Холбоо барих
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <p>
                  <span className="text-platinum/60">Утас: </span>
                  <a
                    href="tel:99119911"
                    className="text-platinum/90 transition-colors hover:text-gold-bright"
                  >
                    99119911
                  </a>
                </p>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <p>
                  <span className="text-platinum/60">Имэйл: </span>
                  <a
                    href="mailto:info@azasim.mn"
                    className="text-platinum/90 transition-colors hover:text-gold-bright"
                  >
                    info@azasim.mn
                  </a>
                </p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  <span className="text-platinum/60">Хаяг: </span>
                  <span className="text-platinum/90">
                    Бага тойруу-20, P.O.Бокс 349, СХД - 8-р хороо, Улаанбаатар
                    14200
                  </span>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="mx-auto w-full max-w-7xl px-4 py-5 md:px-6 lg:px-8">
          <p className="text-center text-xs text-platinum/60 md:text-left">
            © 2026 Алтанзаяа Академи
          </p>
        </div>
      </div>
    </footer>
  );
}
