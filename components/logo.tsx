import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand logo. The PNG has a dark midnight background baked in, so:
 *  - "emblem" (the full lockup image) belongs on dark surfaces only;
 *  - "mark" renders the square emblem inside a rounded dark chip, safe anywhere;
 *  - "full" = mark chip + text wordmark, the default for navbars/topbars.
 */
export function Logo({
  variant = "full",
  className,
  dark = false,
  markSize = 40,
  emblemWidth = 280,
  priority = false,
}: {
  variant?: "full" | "mark" | "emblem";
  className?: string;
  /** Set when the logo sits on a dark surface (adjusts wordmark colors). */
  dark?: boolean;
  markSize?: number;
  emblemWidth?: number;
  priority?: boolean;
}) {
  if (variant === "emblem") {
    return (
      <Image
        src="/aza-sim-logo.png"
        alt="AZA Sim — Алтанзаяа Академи"
        width={emblemWidth}
        height={Math.round(emblemWidth * (800 / 1211))}
        priority={priority}
        className={cn("h-auto rounded-2xl", className)}
      />
    );
  }

  const mark = (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-navy-950 ring-1 ring-gold/40",
        variant === "mark" && className
      )}
      style={{ width: markSize, height: markSize }}
    >
      <Image
        src="/aza-sim-mark.png"
        alt="AZA Sim"
        width={markSize}
        height={markSize}
        priority={priority}
        className="size-full object-cover"
      />
    </span>
  );

  if (variant === "mark") return mark;

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {mark}
      <span
        className={cn(
          "text-xl font-extrabold tracking-tight",
          dark ? "text-gold-bright" : "text-gold-dark"
        )}
      >
        AZA{" "}
        <span className={cn("font-semibold", dark ? "text-platinum" : "text-navy-900")}>
          Sim
        </span>
      </span>
    </span>
  );
}

/** Back-compat: the old ring mark — now the image chip. */
export function LogoMark({ className }: { className?: string }) {
  return <Logo variant="mark" className={className} markSize={44} />;
}
