import Link from "next/link";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

const navLinks: { href: string; label: string }[] = [
  { href: "#features", label: "Боломжууд" },
  { href: "#simulation", label: "Симуляци" },
  { href: "#pricing", label: "Үнэ" },
];

export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <Link href="/" aria-label="AZA Sim — нүүр хуудас">
          <Logo variant="full" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Үндсэн цэс">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-gold-dark"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button asChild className="btn-gold">
          <Link href="/login">Нэвтрэх</Link>
        </Button>
      </div>
    </header>
  );
}
