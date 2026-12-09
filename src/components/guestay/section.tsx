import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Generous gallery rhythm with crisp max width.
export const sectionClass =
  "mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24 md:px-10 md:py-32";

// Restrained editorial heading tuned for Instrument Serif + strict WCAG AAA contrast.
export function SectionIntro({
  kicker,
  title,
  body,
  dark = false,
  className,
}: {
  kicker?: string;
  title: ReactNode;
  body?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {kicker && (
        <p
          className={cn(
            "mb-4 font-mono text-[11px] font-medium tracking-[0.14em] uppercase",
            dark ? "text-emerald-400" : "text-brand",
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-4xl leading-[1.04] font-normal tracking-[-0.015em] text-balance sm:text-[2.85rem] md:text-[3.5rem]",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            "mt-5 max-w-xl text-[15px] leading-[1.7] md:text-base",
            dark ? "text-slate-300" : "text-muted-foreground",
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
}
