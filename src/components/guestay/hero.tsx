import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { FACTS, whatsappUrl, type PropertyContext } from "@/lib/guestay";

export function GuestayHero({ property }: { property: PropertyContext }) {
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden bg-night text-white">
        <img
          src="/guestay/hero-resort-dusk.webp"
          alt="Paviliun kayu jati dan kolam batu vulkanik vila butik di Ubud saat senja"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-[#090d16] via-[#090d16]/60 via-45% to-[#090d16]/20"
        />

        <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-12 md:px-10 md:pt-52 md:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-emerald-300 uppercase">
                {property.custom
                  ? `Disiapkan khusus untuk ${property.name}`
                  : "Direct Booking, Front Office & Laporan Hotel Indonesia"}
              </p>

              <h1 className="mt-4 font-display text-[2.65rem] leading-[1.03] font-normal tracking-[-0.015em] text-balance text-white sm:text-6xl lg:text-[4.1rem]">
                {property.custom
                  ? `Repeat guest ${property.name} masih diarahkan ke OTA? 20% omzet Anda bocor di situ.`
                  : "Repeat guest dan follower Instagram Anda masih diarahkan ke OTA? 20% omzet Anda bocor di situ."}
              </h1>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-slate-600 lg:pl-10">
              <p className="text-[15px] leading-[1.7] text-slate-200">
                Website booking resmi bermerek Anda sendiri, lengkap dengan Front Office, pengaturan tarif, dan laporan
                pajak PBJT untuk semua properti Anda.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl(property)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-sm bg-white px-5 text-sm font-medium text-foreground transition-colors hover:bg-slate-100"
                >
                  Jadwalkan demo via WhatsApp
                  <ArrowUpRightIcon className="size-4" />
                </a>
                <a
                  href="#komisi"
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-slate-400 bg-[#090d16]/70 px-5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-[#090d16]/90"
                >
                  Hitung komisi OTA
                  <ArrowDownIcon className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-white">
        <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 md:grid-cols-4">
          {FACTS.map((fact, idx) => (
            <li
              key={fact.value}
              className={[
                "px-6 py-7 md:px-8 md:py-9",
                idx >= 2 && "border-t border-border md:border-t-0",
                idx % 2 === 1 && "border-l border-border",
                idx > 0 && "md:border-l md:border-border",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="block font-display text-5xl leading-none font-normal tracking-tight text-foreground tabular-nums md:text-[3.3rem]">
                {fact.value}
              </span>
              <span className="mt-2.5 block text-xs leading-relaxed text-muted-foreground md:text-[13px]">
                {fact.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
