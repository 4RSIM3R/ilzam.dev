import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { CONTACT_EMAIL, START_STEPS, whatsappUrl, type PropertyContext } from "@/lib/guestay";

export function GuestayCta({ property }: { property: PropertyContext }) {
  return (
    <section id="mulai" className="scroll-mt-20 bg-night text-white">
      <div className="mx-auto grid w-full max-w-6xl lg:grid-cols-12">
        <div className="px-6 py-20 md:px-10 md:py-28 lg:col-span-7 lg:pr-14">
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-emerald-400 uppercase">
            Demo langsung 15 menit
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.04] font-normal tracking-[-0.015em] text-balance text-white sm:text-[2.85rem] md:text-[3.5rem]">
            Lihat cara Guestay bekerja untuk{" "}
            {property.custom ? property.name : "properti Anda"}.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-slate-300 md:text-base">
            Kirim pesan singkat di WhatsApp. Kami tunjukkan alurnya dari website tamu sampai laporan keuangan, tanpa
            komitmen di muka.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(property)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-sm bg-white px-6 text-sm font-medium text-foreground transition-colors hover:bg-slate-100"
            >
              Jadwalkan demo via WhatsApp
              <ArrowUpRightIcon className="size-4" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Demo Guestay${property.custom ? ` untuk ${property.name}` : ""}`)}`}
              className="inline-flex h-12 items-center gap-2 rounded-sm border border-slate-500 px-6 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <MailIcon className="size-4" />
              Kirim email
            </a>
          </div>

          <ol className="mt-14 divide-y divide-slate-800 border-y border-slate-800">
            {START_STEPS.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4">
                <span className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative min-h-[360px] overflow-hidden lg:col-span-5 lg:min-h-full">
          <img
            src="/guestay/pool-ubud.webp"
            alt="Kolam renang alami menghadap hutan tropis Ubud"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-night/65 via-transparent to-night/25 lg:bg-linear-to-r lg:from-night/50 lg:via-transparent lg:to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
