import { useState } from "react";
import { Input } from "@/components/ui/input";
import { DIRECT_SHARES, OTA_COMMISSION, OTA_COST_SOURCE, formatIdr } from "@/lib/guestay";
import { cn } from "@/lib/utils";

const NIGHTS = 30;

const REVENUE_PRESETS = [
  { label: "150 jt", value: 150_000_000 },
  { label: "350 jt", value: 350_000_000 },
  { label: "750 jt", value: 750_000_000 },
];

function NightGrid({ rate, share }: { rate: number; share: number }) {
  const otaNights = Math.round((NIGHTS * rate) / 100);
  const returned = Math.round((otaNights * share) / 100);
  const ownerNights = NIGHTS - otaNights;
  const remainingOta = otaNights - returned;

  return (
    <div className="flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-slate-800 pb-3 text-xs">
          <span className="font-medium text-white">Simulasi 30 malam terjual per bulan</span>
          <span className="font-mono text-slate-300 tabular-nums">Komisi OTA {rate}%</span>
        </div>

        <ol aria-hidden="true" className="mt-5 grid grid-cols-10 gap-1.5">
          {Array.from({ length: NIGHTS }, (_, i) => {
            const kind = i < ownerNights ? "owner" : i < ownerNights + returned ? "returned" : "ota";
            return (
              <li
                key={i}
                className={cn(
                  "flex aspect-square items-end justify-start rounded-[2px] p-1.5 font-mono text-[10px] font-medium tabular-nums transition-colors duration-300",
                  kind === "owner" && "bg-slate-100 text-slate-900",
                  kind === "returned" && "bg-emerald-400 font-semibold text-[#090d16]",
                  kind === "ota" && "border border-slate-700 bg-slate-900/60 text-slate-400",
                )}
              >
                {i + 1}
              </li>
            );
          })}
        </ol>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-800 pt-5 text-xs">
        <div>
          <dt className="flex items-center gap-2 text-slate-300">
            <span className="size-2 bg-slate-100" />
            Masuk ke Anda
          </dt>
          <dd className="mt-1 font-mono text-base text-white tabular-nums">{ownerNights} malam</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-emerald-400">
            <span className="size-2 bg-emerald-400" />
            Kembali ke kas
          </dt>
          <dd className="mt-1 font-mono text-base font-medium text-emerald-400 tabular-nums">+{returned} malam</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-slate-400">
            <span className="size-2 border border-slate-500" />
            Ke OTA
          </dt>
          <dd className="mt-1 font-mono text-base text-slate-200 tabular-nums">{remainingOta} malam</dd>
        </div>
      </dl>
    </div>
  );
}

// Section 2: Concise, high-impact visual OTA ROI calculator directly below the hero.
export function LeakSection() {
  const [revenue, setRevenue] = useState(150_000_000);
  const [rate, setRate] = useState(OTA_COMMISSION.typical);
  const [share, setShare] = useState(DIRECT_SHARES[1].value);
  const paid = Math.round(revenue * (rate / 100) * 12);
  const kept = Math.round(paid * (share / 100));
  const shareLabel = DIRECT_SHARES.find((s) => s.value === share)?.label;

  return (
    <section id="komisi" className="scroll-mt-20 bg-night text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-[0.14em] text-emerald-400 uppercase">
              Hitungan komisi OTA
            </p>
            <h2 className="font-display text-4xl leading-[1.04] font-normal tracking-[-0.015em] text-balance text-white sm:text-[2.85rem] md:text-[3.4rem]">
              Jual 5 malam di OTA, hasil 1 malamnya habis untuk komisi.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-slate-300">
              Rata-rata biaya OTA di Indonesia mencapai 20% dari nilai kamar. Tetap jualan di OTA untuk tamu baru, dan
              arahkan tamu repeat ke website resmi Anda.
            </p>
            <a
              href={OTA_COST_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white"
            >
              Sumber: {OTA_COST_SOURCE.label}
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-12 border-t border-slate-800 pt-12 lg:grid-cols-2 lg:gap-16">
          <NightGrid rate={rate} share={share} />

          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="guestay-revenue"
                  className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-200 uppercase"
                >
                  Omzet kamar dari OTA per bulan
                </label>
                <div className="flex gap-1.5">
                  {REVENUE_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setRevenue(preset.value)}
                      aria-label={`Atur omzet Rp ${preset.label} per bulan`}
                      className={cn(
                        "cursor-pointer rounded-sm border px-2 py-0.5 font-mono text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400",
                        revenue === preset.value
                          ? "border-white bg-white font-medium text-[#090d16]"
                          : "border-slate-700 text-slate-300 hover:border-slate-400 hover:text-white",
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative mt-2.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center font-mono text-sm text-slate-400">
                  Rp
                </span>
                <Input
                  id="guestay-revenue"
                  inputMode="numeric"
                  autoComplete="off"
                  value={revenue ? revenue.toLocaleString("id-ID") : ""}
                  onChange={(event) => setRevenue(Number(event.target.value.replace(/\D/g, "").slice(0, 13)))}
                  className="h-11 rounded-sm border-slate-700 bg-night-raised pl-11 font-mono text-base text-white tabular-nums focus-visible:border-emerald-400 focus-visible:ring-0 md:text-base"
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="guestay-rate"
                  className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-200 uppercase"
                >
                  Rata-rata komisi OTA Anda
                </label>
                <span className="font-mono text-sm font-medium text-emerald-400 tabular-nums">{rate}%</span>
              </div>
              <input
                id="guestay-rate"
                type="range"
                min={OTA_COMMISSION.min}
                max={OTA_COMMISSION.max}
                step={1}
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                className="mt-3 w-full cursor-pointer accent-emerald-400"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>15%</span>
                <span>20% rata-rata</span>
                <span>25%</span>
              </div>
            </div>

            <fieldset>
              <legend className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-200 uppercase">
                Jika sebagian tamu pesan langsung
              </legend>
              <div className="mt-2.5 grid grid-cols-3 border border-slate-700 bg-night-raised">
                {DIRECT_SHARES.map((option, idx) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex h-10 cursor-pointer items-center justify-center text-sm text-slate-300 transition-colors has-checked:bg-white has-checked:font-medium has-checked:text-[#090d16]",
                      idx > 0 && "border-l border-slate-700",
                    )}
                  >
                    <input
                      type="radio"
                      name="guestay-share"
                      value={option.value}
                      checked={share === option.value}
                      onChange={() => setShare(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-6 border-t border-slate-800 pt-6 sm:grid-cols-2" aria-live="polite">
              <div>
                <p className="text-xs text-slate-300">Komisi keluar ke OTA / tahun</p>
                <p className="mt-2 font-display text-4xl font-normal tracking-tight break-words text-white tabular-nums md:text-[2.45rem]">
                  {formatIdr(paid)}
                </p>
              </div>
              <div>
                <p className="text-xs text-emerald-400">Tetap di kas ({shareLabel} direct)</p>
                <p className="mt-2 font-display text-4xl font-normal tracking-tight break-words text-emerald-400 tabular-nums md:text-[2.45rem]">
                  {formatIdr(kept)}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Estimasi sebelum biaya transaksi payment gateway (QRIS, VA, atau kartu).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
