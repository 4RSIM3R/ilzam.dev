import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRightIcon } from "lucide-react";
import { useActiveSection } from "@/components/landing-nav";
import { whatsappUrl, type PropertyContext } from "@/lib/guestay";
import { cn } from "@/lib/utils";

const links = [
  { label: "Hitung Komisi", href: "#komisi" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Lihat Sistem", href: "#produk" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "FAQ", href: "#faq" },
];

const sectionIds = [...links.map((link) => link.href.slice(1)), "mulai"];

export function GuestayNav({ property }: { property: PropertyContext }) {
  const { scrollY } = useScroll();
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setScrolled(window.scrollY > 40), []);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-white/95 text-foreground backdrop-blur-sm"
          : "bg-linear-to-b from-[#090d16]/80 to-transparent text-white",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
        <a href="#top" className="flex items-baseline gap-3" aria-label="Guestay, kembali ke atas">
          <span className="font-display text-2xl font-normal tracking-[-0.01em]">Guestay</span>
          {property.custom && (
            <span
              className={cn(
                "hidden border-l pl-3 text-xs sm:inline",
                scrolled ? "border-border text-muted-foreground" : "border-slate-500 text-slate-200",
              )}
            >
              {property.name}
            </span>
          )}
        </a>

        <nav aria-label="Navigasi bagian halaman" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {links.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative py-1 text-[13px] font-medium transition-colors",
                      scrolled
                        ? isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                        : isActive
                          ? "text-white"
                          : "text-slate-200 hover:text-white",
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 -bottom-[21px] h-[2px]",
                          scrolled ? "bg-brand" : "bg-emerald-400",
                        )}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={whatsappUrl(property)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-sm px-4 text-[13px] font-medium transition-colors",
            scrolled
              ? "bg-brand text-white hover:bg-brand/90"
              : "bg-white text-foreground hover:bg-slate-100",
          )}
        >
          Jadwalkan demo
          <ArrowUpRightIcon className="size-3.5" />
        </a>
      </div>
    </header>
  );
}
