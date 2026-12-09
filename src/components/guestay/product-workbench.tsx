import { useState } from "react";
import { PRODUCT_TABS, type PropertyContext, type ShowcaseTabId } from "@/lib/guestay";
import { cn } from "@/lib/utils";
import { SectionIntro } from "./section";
import { BrowserFrame, ScaledStage } from "./stage";
import { GuestPageScreen, HomeScreen } from "./screens-guest";
import { RateCalendarScreen, RoomChartScreen, TaxReportScreen } from "./screens-backoffice";

const BRAND_PRESETS = [
  { label: "Emerald", hex: "#065f46" },
  { label: "Obsidian", hex: "#09090b" },
  { label: "Cobalt", hex: "#1d4ed8" },
  { label: "Rausch", hex: "#be123c" },
];

// Consistent aspect ratio across all 5 tabs eliminates layout jump on switch.
const STAGE = { width: 1240, height: 800 };

function TabScreen({ id, property }: { id: ShowcaseTabId; property: PropertyContext }) {
  switch (id) {
    case "website":
      return <HomeScreen property={property} />;
    case "portal":
      return <GuestPageScreen property={property} />;
    case "frontoffice":
      return <RoomChartScreen property={property} />;
    case "rates":
      return <RateCalendarScreen property={property} />;
    case "reports":
      return <TaxReportScreen property={property} />;
  }
}

// Section 4: Unified interactive showcase covering guest booking, self-service
// portal, Front Office, pricing, and accounting reports.
export function ProductWorkbench({ property }: { property: PropertyContext }) {
  const [activeId, setActiveId] = useState<ShowcaseTabId>("website");
  const [brandHex, setBrandHex] = useState(BRAND_PRESETS[0].hex);
  const current = PRODUCT_TABS.find((t) => t.id === activeId) ?? PRODUCT_TABS[0];
  const isGuestFacing = activeId === "website" || activeId === "portal";

  return (
    <section id="produk" className="scroll-mt-20 border-y border-border bg-muted">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro
            kicker="Lihat sistemnya langsung"
            title="Satu sistem dari website tamu sampai laporan pajak bulanan."
          />

          {isGuestFacing && (
            <div className="flex shrink-0 items-center gap-2" role="group" aria-label="Coba warna merek">
              <span className="text-xs text-muted-foreground">Coba warna merek:</span>
              {BRAND_PRESETS.map((preset) => (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => setBrandHex(preset.hex)}
                  title={preset.label}
                  aria-label={`Ubah warna merek ke ${preset.label}`}
                  aria-pressed={brandHex === preset.hex}
                  className={cn(
                    "flex size-6 cursor-pointer items-center justify-center rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    brandHex === preset.hex ? "scale-110 border-foreground" : "border-transparent hover:scale-105",
                  )}
                >
                  <span className="size-4 rounded-full" style={{ backgroundColor: preset.hex }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clean 5-tab architectural selector bar */}
        <div
          role="tablist"
          aria-label="Modul Guestay"
          className="mt-12 flex overflow-x-auto border border-border bg-card lg:grid lg:grid-cols-5"
        >
          {PRODUCT_TABS.map((tab, idx) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                id={`guestay-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="guestay-workbench-panel"
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "relative flex min-w-[152px] shrink-0 cursor-pointer items-center justify-between gap-3 border-r border-border px-4 py-3.5 text-left transition-colors last:border-r-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand lg:min-w-0",
                  isActive ? "bg-foreground text-white" : "bg-card text-foreground hover:bg-muted/70",
                )}
              >
                <span className="text-sm font-medium">{tab.label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    isActive ? "text-emerald-400" : "text-muted-foreground",
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact executive summary left + full live screen right */}
        <div
          id="guestay-workbench-panel"
          role="tabpanel"
          aria-labelledby={`guestay-tab-${activeId}`}
          className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-4">
            <h3 className="font-display text-3xl leading-[1.12] font-normal tracking-[-0.01em] text-foreground">
              {current.headline}
            </h3>
            <ul className="mt-6 space-y-4 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {!isGuestFacing && (
              <p className="mt-6 text-xs text-muted-foreground">
                Antarmuka backoffice staf saat ini berbahasa Inggris, persis seperti pratinjau ini.
              </p>
            )}
          </div>

          <div className="bg-card p-3 ring-1 ring-border sm:p-4 lg:col-span-8">
            <ScaledStage width={STAGE.width} height={STAGE.height}>
              <BrowserFrame
                url={`${property.domain}${current.urlPath}`}
                brandColor={brandHex}
                className="size-full"
              >
                <TabScreen id={activeId} property={property} />
              </BrowserFrame>
            </ScaledStage>
          </div>
        </div>
      </div>
    </section>
  );
}
