import { SectionIntro } from "./section";

// Section 3: Pure, uncluttered editorial photography showing the guest experience
// a luxury Indonesian hotel/villa group owns on its direct channel.
export function ShowcaseSection() {
  return (
    <section id="pengalaman" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24 md:px-10 md:py-28">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionIntro
            kicker="Jalur direct booking milik sendiri"
            title="Tampilkan properti Anda sekelas aslinya, lengkap dengan upsell spa dan tur."
          />
        </div>
        <p className="text-[15px] leading-[1.7] text-muted-foreground lg:col-span-5">
          Di OTA, properti Anda bersaing di kotak yang sama dengan kompetitor. Di website resmi, tamu langsung melihat
          kamar terbaik, tarif Nett, dan layanan tambahan Anda.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        <figure>
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img
              src="/guestay/suite-sanctuary.webp"
              alt="Interior Deluxe Suite berdesain kayu jati dan batu kapur menghadap taman tropis"
              className="size-full object-cover"
            />
          </div>
          <figcaption className="mt-4 border-t border-border pt-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand uppercase">Tarif Nett</p>
            <p className="mt-1 font-display text-2xl leading-tight text-foreground">
              Harga jelas sejak awal, tanpa kejutan ++ di checkout.
            </p>
          </figcaption>
        </figure>

        <figure>
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img
              src="/guestay/spa-pavilion.webp"
              alt="Paviliun spa Bali terbuka berbahan batu vulkanik dan kayu jati di tepi kolam"
              className="size-full object-cover"
            />
          </div>
          <figcaption className="mt-4 border-t border-border pt-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand uppercase">Upsell &amp; Add-on</p>
            <p className="mt-1 font-display text-2xl leading-tight text-foreground">
              Jual spa, tur, antar-jemput, dan gift voucher dari website dan portal tamu.
            </p>
          </figcaption>
        </figure>

        <figure>
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img
              src="/guestay/editorial-craft-breakfast.webp"
              alt="Sarapan pagi di teras kayu jati menghadap lembah berkabut Ubud"
              className="size-full object-cover"
            />
          </div>
          <figcaption className="mt-4 border-t border-border pt-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand uppercase">Value-Add Direct</p>
            <p className="mt-1 font-display text-2xl leading-tight text-foreground">
              Tawarkan free late check-out atau sarapan agar tamu pesan langsung.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
