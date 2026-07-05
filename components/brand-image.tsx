"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand-treated photo: rounded corners, optional navy/gold duotone scrim,
 * gentle hover zoom, and a graceful navy→gold gradient fallback if the
 * file is missing — a broken photo must never break the layout.
 *
 * The caller's `className` must give the wrapper a size (aspect-*, h-*, fill
 * parent, etc.) — the image uses `fill`.
 */
export function BrandImage({
  src,
  alt,
  className,
  imgClassName,
  scrim = "duotone",
  hoverZoom = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  scrim?: "none" | "duotone" | "dark-bottom" | "dark-full";
  hoverZoom?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = React.useState(false);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-navy-900",
        className
      )}
    >
      {failed ? (
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-800 to-gold-dark" />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover",
            hoverZoom &&
              "transition-transform duration-500 ease-out group-hover:scale-105",
            imgClassName
          )}
        />
      )}
      {scrim === "duotone" && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy-950/60 via-navy-900/20 to-transparent mix-blend-multiply" />
      )}
      {scrim === "duotone" && (
        <div className="pointer-events-none absolute inset-0 bg-gold/10 mix-blend-overlay" />
      )}
      {scrim === "dark-bottom" && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent" />
      )}
      {scrim === "dark-full" && (
        <div className="pointer-events-none absolute inset-0 bg-navy-950/70" />
      )}
    </div>
  );
}
