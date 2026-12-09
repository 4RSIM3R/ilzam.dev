import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LockIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Product screens are drawn at one fixed size and scaled to fit, so a phone
 * shows the same composition as a desktop, only smaller. The stage stays
 * invisible until it knows its scale, which needs the island to hydrate.
 */
export function ScaledStage({
  width,
  height,
  className,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={cn("relative w-full", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        className="absolute top-0 left-0 origin-top-left transition-opacity duration-300"
        style={{ width, height, transform: `scale(${scale ?? 1})`, opacity: scale === null ? 0 : 1 }}
      >
        {children}
      </div>
    </div>
  );
}

export function BrowserFrame({
  url,
  brandColor,
  className,
  children,
}: {
  url: string;
  brandColor?: string;
  className?: string;
  children: ReactNode;
}) {
  const style = brandColor ? ({ "--mockup-brand": brandColor } as CSSProperties) : undefined;
  return (
    <div
      style={style}
      className={cn(
        "guestay-mockup flex flex-col overflow-hidden rounded-lg border border-black/10 bg-background shadow-[0_20px_50px_-24px_rgba(14,17,16,0.28)]",
        className,
      )}
    >
      <div className="flex h-10 shrink-0 items-center gap-4 border-b border-border bg-[#f6f6f4] px-4">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-black/12" />
          <span className="size-2.5 rounded-full bg-black/12" />
          <span className="size-2.5 rounded-full bg-black/12" />
        </div>
        <p className="mx-auto flex w-96 items-center justify-center gap-1.5 rounded-md border border-black/6 bg-white px-3 py-1 text-xs text-muted-foreground">
          <LockIcon aria-hidden="true" className="size-3 text-muted-foreground/70" />
          <span className="truncate">{url}</span>
        </p>
        <span className="w-12" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function PhoneFrame({
  brandColor,
  className,
  children,
}: {
  brandColor?: string;
  className?: string;
  children: ReactNode;
}) {
  const style = brandColor ? ({ "--mockup-brand": brandColor } as CSSProperties) : undefined;
  return (
    <div
      style={style}
      className={cn(
        "guestay-mockup rounded-phone bg-[#141615] p-3 shadow-[0_28px_60px_-24px_rgba(14,17,16,0.45)] ring-1 ring-black/10",
        className,
      )}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-phone-screen bg-background">
        <div
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-[#141615]"
        />
        <div className="h-10 shrink-0" />
        {children}
      </div>
    </div>
  );
}
