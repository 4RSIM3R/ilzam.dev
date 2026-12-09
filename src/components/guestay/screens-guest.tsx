import type { ReactNode } from "react";
import {
  BedDoubleIcon,
  BedSingleIcon,
  CheckIcon,
  ChevronLeftIcon,
  CircleCheckIcon,
  CircleXIcon,
  CoffeeIcon,
  CopyIcon,
  LockIcon,
  MapPinIcon,
  MaximizeIcon,
  MenuIcon,
  MessageCircleIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react";
import { formatIdr, type PropertyContext } from "@/lib/guestay";
import { cn } from "@/lib/utils";
import { BOOKING } from "./screens-backoffice";

/*
 * The guest side, copied from the real site and guest page (resources/js/pages/site
 * and components/site in the Guestay app) at real size, with the strings from
 * lang/id. The owner's brand colour drives the buttons; the built-in Rausch is
 * shown. Rooms, rate plans and add-ons come from the seeders. Rina's stay:
 * Deluxe Room, Room & Breakfast, Monday 11 to Thursday 14 January 2027.
 */

export const STAY = {
  property: "Resor Tebing Ubud",
  city: "Kabupaten Gianyar",
  address: "Jl. Raya Sanggingan No. 21, Kabupaten Gianyar",
  range: "11 Jan – 14 Jan",
  dates: "Sen, 11 Jan 2027 → Kam, 14 Jan 2027",
  nights: 3,
  guests: "2 dewasa",
  email: "rina.k@contoh.id",
  roomPrice: 6_300_000,
  service: 630_000,
  tax: 693_000,
  total: 7_623_000,
  deposit: 2_286_900,
  balance: 5_336_100,
  balanceDue: "Sen, 4 Jan 2027",
  linkExpires: "21 Jan",
};

function GBtn({ variant = "default", size = "default", className, children }: { variant?: "default" | "outline"; size?: "default" | "sm" | "lg"; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap",
        variant === "default" ? "bg-primary text-primary-foreground" : "border bg-background",
        size === "default" && "h-9 px-4",
        size === "sm" && "h-8 px-3",
        size === "lg" && "h-10 px-6",
        className,
      )}
    >
      {children}
    </span>
  );
}

// The site header: the owner's name in Fraunces, then the nav, the ID/EN pill and sign-in.
function SiteHeader({ property, compact = false }: { property: PropertyContext; compact?: boolean }) {
  return (
    <header className="shrink-0 border-b border-border bg-background">
      <div className={cn("mx-auto flex h-16 items-center justify-between gap-4", compact ? "px-4" : "max-w-6xl px-6")}>
        <span className="truncate font-display text-xl font-semibold tracking-tight">{property.name}</span>
        {compact ? (
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <span className="flex size-9 items-center justify-center">
              <MenuIcon className="size-5" />
            </span>
          </div>
        ) : (
          <nav className="flex items-center gap-6">
            <span className="text-sm font-medium text-muted-foreground">Cari</span>
            <span className="text-sm font-medium text-muted-foreground">Rekreasi</span>
            <LanguageSwitch />
            <GBtn variant="outline" size="sm">
              Masuk
            </GBtn>
          </nav>
        )}
      </div>
    </header>
  );
}

function LanguageSwitch() {
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="rounded-md bg-foreground px-2 py-1 font-semibold text-background">ID</span>
      <span className="rounded-md px-2 py-1 text-muted-foreground">EN</span>
    </div>
  );
}

function FromPrice({ amount }: { amount: number }) {
  return (
    <p className="flex flex-col leading-tight">
      <span className="text-xs text-muted-foreground">Mulai</span>
      <span>
        <span className="text-lg font-semibold">{formatIdr(amount)}</span>
        <span className="text-sm text-muted-foreground"> / malam</span>
      </span>
      <span className="text-xs text-muted-foreground">Termasuk biaya layanan dan pajak</span>
    </p>
  );
}

const PROPERTIES = [
  { name: "Resor Tebing Ubud", kind: "Resor · Bintang 5", city: "Kabupaten Gianyar", from: 1_875_500, photo: "/guestay/hero-resort-dusk.webp", rating: "4.9", reviews: 28 },
  { name: "Villa Sawah Canggu", kind: "Vila Privat", city: "Kabupaten Badung", from: 3_630_000, photo: "/guestay/property-aerial.webp", rating: "5.0", reviews: 19 },
  { name: "Sanctuary Lembah Ubud", kind: "Boutique Suite", city: "Kabupaten Gianyar", from: 2_450_000, photo: "/guestay/pool-ubud.webp", rating: "4.8", reviews: 14 },
];

// Home page: hero photo, the search pill, perks, then the owner's properties.
export function HomeScreen({ property }: { property: PropertyContext }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-background text-foreground">
      {/* The chat button the site shows once the owner adds a WhatsApp number. */}
      <span className="absolute right-6 bottom-6 z-10 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg">
        <MessageCircleIcon className="size-7" />
      </span>
      <SiteHeader property={property} />
      <section className="relative shrink-0">
        <img src="/guestay/hero-resort-dusk.webp" alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/15" />
        <div className="relative mx-auto flex h-112 max-w-6xl flex-col justify-end gap-8 px-6 pb-12">
          <div className="flex max-w-2xl flex-col gap-3 text-white">
            <h1 className="font-display text-6xl font-semibold tracking-tight text-balance">Villa privat di tengah sawah Ubud</h1>
            <p className="text-lg text-white/85">Pesan langsung ke properti. Harga sudah termasuk biaya layanan dan pajak.</p>
          </div>
          <div className="flex items-center gap-1 rounded-2xl border border-border bg-card p-1.5 shadow-md">
            {[
              ["Tujuan", "Ubud"],
              ["Tanggal", `${STAY.range} · ${STAY.nights} malam`],
              ["Tamu", STAY.guests],
            ].map(([label, value]) => (
              <div key={label} className="flex-1 rounded-xl px-4 py-2.5">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <p className="text-sm font-semibold text-foreground">{value}</p>
              </div>
            ))}
            <GBtn size="lg" className="h-12 rounded-xl px-6">
              <SearchIcon className="size-4" />
              Cari
            </GBtn>
          </div>
        </div>
      </section>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-10">
        <ul className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-card p-6">
          {["Late check-out sampai 14:00 untuk pesan langsung", "Antar-jemput bandara gratis untuk 3 malam atau lebih", "Sarapan gratis di hari pertama"].map((perk) => (
            <li key={perk} className="flex items-start gap-3">
              <CircleCheckIcon className="mt-0.5 size-5 shrink-0 text-success" />
              <span className="font-medium">{perk}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-5">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Properti kami</h2>
            <span className="text-sm font-medium underline underline-offset-4">Lihat semua</span>
          </div>
          <div className="grid grid-cols-3 gap-x-6">
            {PROPERTIES.map((item) => (
              <div key={item.name} className="flex flex-col gap-3">
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted">
                  <img src={item.photo} alt="" className="size-full object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold">{item.kind}</span>
                </div>
                <div className="flex flex-col gap-1 px-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg leading-snug font-semibold">{item.name}</h3>
                    <span className="flex shrink-0 items-center gap-1 pt-1 text-sm">
                      <StarIcon className="size-3.5 fill-current text-amber-500" />
                      <b className="font-semibold">{item.rating}</b>
                      <span className="text-muted-foreground">({item.reviews})</span>
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPinIcon className="size-3.5" />
                    {item.city}
                  </p>
                  <div className="pt-2">
                    <FromPrice amount={item.from} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type Fact = { icon: typeof CoffeeIcon; text: string; good: boolean };

const RATE_PLANS: { name: string; description: string; facts: Fact[]; total: number; night: number; left?: number }[] = [
  {
    name: "Room Only",
    description: "Kamar tanpa sarapan. Dibayar penuh saat memesan, gratis pembatalan hingga 3 hari sebelum kedatangan.",
    facts: [
      { icon: BedSingleIcon, text: "Tanpa makan", good: false },
      { icon: CircleCheckIcon, text: "Pembatalan gratis sampai 3 hari sebelum kedatangan; setelah itu dikenakan biaya malam pertama", good: true },
      { icon: WalletIcon, text: "Bayar penuh saat memesan", good: false },
    ],
    total: 6_534_000,
    night: 2_178_000,
  },
  {
    name: "Room & Breakfast",
    description: "Termasuk sarapan untuk tamu kamar. Deposit 30% saat memesan, sisanya 7 hari sebelum kedatangan.",
    facts: [
      { icon: CoffeeIcon, text: "Termasuk sarapan", good: true },
      { icon: CircleCheckIcon, text: "Pembatalan gratis sampai 7 hari sebelum kedatangan; setelah itu dikenakan biaya malam pertama", good: true },
      { icon: WalletIcon, text: "Bayar 30% saat memesan, sisanya 7 hari sebelum kedatangan", good: false },
    ],
    total: STAY.total,
    night: 2_541_000,
    left: 2,
  },
  {
    name: "Non-Refundable",
    description: "Harga terendah. Dibayar penuh saat memesan dan tidak dapat dikembalikan.",
    facts: [
      { icon: BedSingleIcon, text: "Tanpa makan", good: false },
      { icon: CircleXIcon, text: "Tidak dapat dikembalikan", good: false },
      { icon: WalletIcon, text: "Bayar penuh saat memesan", good: false },
    ],
    total: 5_626_500,
    night: 1_875_500,
  },
];

function RateFacts({ facts }: { facts: Fact[] }) {
  return (
    <ul className="flex flex-col gap-1 text-sm">
      {facts.map((fact) => (
        <li key={fact.text} className={cn("flex items-start gap-2", fact.good ? "text-success" : "text-muted-foreground")}>
          <fact.icon className="mt-0.5 size-4 shrink-0" />
          {fact.text}
        </li>
      ))}
    </ul>
  );
}

// Property page, "Pilih kamar": the Deluxe Room card with its three rate plans for Rina's dates.
export function RoomTypeScreen({ property }: { property: PropertyContext }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-foreground">
      <SiteHeader property={property} />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 py-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Pilih kamar</h2>
          <p className="text-muted-foreground">Harga untuk {STAY.range}, untuk seluruh masa menginap.</p>
        </div>
        <article className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex">
            <img src="/guestay/suite-sanctuary.webp" alt="" className="w-60 shrink-0 object-cover" />
            <div className="flex flex-col gap-3 p-5">
              <h3 className="font-display text-xl font-semibold">Deluxe Room</h3>
              <div className="flex gap-x-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <BedDoubleIcon className="size-4" />
                  Ranjang king
                </span>
                <span className="flex items-center gap-1.5">
                  <MaximizeIcon className="size-4" />
                  40 m²
                </span>
                <span className="flex items-center gap-1.5">
                  <UsersIcon className="size-4" />
                  Maksimal 3 tamu
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Kamar dengan balkon menghadap lembah, bathtub, dan sarapan di restoran tepi tebing.</p>
              <ul className="flex flex-wrap gap-1.5">
                {["Balkon", "Bathtub", "Minibar"].map((chip) => (
                  <li key={chip} className="rounded-full border px-2.5 py-0.5 text-xs">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="divide-y divide-border border-t border-border">
            {RATE_PLANS.map((plan) => (
              <li key={plan.name} className="flex items-center justify-between gap-6 px-5 py-4">
                <div className="flex flex-col gap-2">
                  <p className="font-semibold">{plan.name}</p>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <RateFacts facts={plan.facts} />
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  {plan.left && <span className="w-fit rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Tinggal {plan.left}</span>}
                  <p className="flex flex-col items-end text-right leading-tight">
                    <span className="text-xl font-semibold">{formatIdr(plan.total)}</span>
                    <span className="text-xs text-muted-foreground">
                      untuk {STAY.nights} malam, {formatIdr(plan.night)} per malam
                    </span>
                    <span className="text-xs text-muted-foreground">Termasuk biaya layanan dan pajak</span>
                  </p>
                  <GBtn className="min-w-28">Pesan</GBtn>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}

function Field({ label, hint, value, tall = false }: { label: string; hint?: string; value: string; tall?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      <span className={cn("flex rounded-md border border-input px-3 text-sm", tall ? "h-20 py-2" : "h-9 items-center")}>{value}</span>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function CheckoutSteps({ current }: { current: number }) {
  const steps = ["Kamar", "Data Anda", "Pembayaran"];
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      {steps.map((step, i) => (
        <li key={step} className={cn("flex items-center gap-2", i > current && "text-muted-foreground")}>
          {i < current ? (
            <span className="flex size-6 items-center justify-center rounded-full bg-success text-xs font-semibold text-white">
              <CheckIcon className="size-3.5" />
            </span>
          ) : (
            <span
              className={cn(
                "flex size-6 items-center justify-center rounded-full text-xs font-semibold",
                i === current ? "bg-foreground text-background" : "border border-border",
              )}
            >
              {i + 1}
            </span>
          )}
          <span className={cn(i === current && "font-medium")}>{step}</span>
          {i < steps.length - 1 && <span className="text-muted-foreground">—</span>}
        </li>
      ))}
    </ol>
  );
}

// Checkout: guest details without an account, and the price breakdown.
export function CheckoutScreen({ property }: { property: PropertyContext }) {
  const rows: [string, number][] = [
    ["Harga kamar", STAY.roomPrice],
    ["Biaya layanan", STAY.service],
    ["Pajak", STAY.tax],
  ];
  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-foreground">
      <SiteHeader property={property} />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-col gap-3">
          <span className="flex w-fit items-center gap-1 text-sm text-muted-foreground">
            <ChevronLeftIcon className="size-4" />
            Kembali ke properti
          </span>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Selesaikan pemesanan</h1>
          <CheckoutSteps current={1} />
        </div>
        <div className="flex items-start gap-6">
          <section className="flex flex-1 flex-col gap-4 rounded-2xl border border-border p-6">
            <h2 className="font-display text-xl font-semibold">Data Anda</h2>
            <p className="text-sm text-muted-foreground">
              Tidak perlu akun. <span className="font-medium text-foreground underline underline-offset-4">Masuk untuk mengisi data Anda</span>
            </p>
            <Field label="Nama lengkap" value={BOOKING.guest} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Email" hint="Konfirmasi dikirim ke alamat ini." value={STAY.email} />
              <Field label="Telepon" value="0812 3456 7890" />
            </div>
            <Field label="Permintaan khusus" hint="Tidak dijamin, tetapi properti akan berusaha memenuhinya." value="Kami tiba sekitar pukul 15:00." tall />
          </section>
          <aside className="flex w-96 shrink-0 flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-md">
            <div className="flex gap-3">
              <img src="/guestay/hero-resort-dusk.webp" alt="" className="size-20 rounded-xl object-cover" />
              <div className="flex flex-col gap-0.5 text-sm">
                <span className="font-display text-base font-semibold">{STAY.property}</span>
                <span className="text-muted-foreground">{STAY.city}</span>
                <span>{STAY.dates}</span>
                <span className="text-muted-foreground">
                  {STAY.nights} malam · {STAY.guests}
                </span>
              </div>
            </div>
            <h2 className="border-t border-border pt-4 font-semibold">Rincian harga</h2>
            <div className="-mt-2 flex flex-col gap-2 text-sm">
              <div className="flex justify-between font-medium">
                <span>Deluxe Room · Room &amp; Breakfast</span>
                <span>{formatIdr(STAY.total)}</span>
              </div>
              <RateFacts facts={RATE_PLANS[1].facts.slice(1)} />
            </div>
            <span className="w-fit text-sm font-medium underline underline-offset-4">Punya kode promo?</span>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-border pt-4 text-sm">
              {rows.map(([label, amount]) => (
                <div key={label} className="contents">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right">{formatIdr(amount)}</dd>
                </div>
              ))}
              <dt className="mt-1 border-t pt-3 text-base font-semibold">Total</dt>
              <dd className="mt-1 border-t pt-3 text-right text-base font-semibold">{formatIdr(STAY.total)}</dd>
              <dt>Bayar sekarang</dt>
              <dd className="text-right font-medium">{formatIdr(STAY.deposit)}</dd>
              <dt className="text-muted-foreground">Bayar nanti paling lambat {STAY.balanceDue}</dt>
              <dd className="text-right">{formatIdr(STAY.balance)}</dd>
            </dl>
            <GBtn size="lg" className="h-12 w-full">
              <LockIcon className="size-4" />
              Pesan dan bayar {formatIdr(STAY.deposit)}
            </GBtn>
            <p className="text-xs text-muted-foreground">Kamar Anda ditahan selama 30 menit sementara Anda membayar.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}

// The confirmation email: Laravel's stock notification template, which the app does not restyle.
export function ConfirmationEmailScreen({ property }: { property: PropertyContext }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-foreground">
      <div className="shrink-0 border-b px-6 py-4">
        <p className="text-lg font-semibold">Pemesanan {BOOKING.code} telah dikonfirmasi</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {property.name} &lt;halo@{property.domain}&gt; · kepada {STAY.email}
        </p>
      </div>
      <div className="flex-1 bg-zinc-50 py-6" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <p className="text-center text-lg font-bold text-zinc-900">{property.name}</p>
        <div className="mx-auto mt-6 w-142 rounded border border-zinc-200 bg-white p-8 text-base leading-relaxed text-zinc-600">
          <p className="text-lg font-bold text-zinc-900">Halo {BOOKING.guest},</p>
          <p className="mt-4">Menginap Anda di {STAY.property} dari 2027-01-11 sampai 2027-01-14 telah dikonfirmasi.</p>
          <p className="mt-4">
            Total: {formatIdr(STAY.total)}. Dibayar: {formatIdr(STAY.deposit)}.
          </p>
          <p className="mt-4">
            Sisa {formatIdr(STAY.balance)}, jatuh tempo 2027-01-04.
          </p>
          <p className="mt-6 text-center">
            <span className="inline-block rounded bg-zinc-900 px-5 py-2 text-white">Lihat pemesanan Anda</span>
          </p>
          <p className="mt-6">Buat akun dengan alamat email ini untuk mengelola pemesanan secara online.</p>
          <p className="mt-4">
            Salam,
            <br />
            {property.name}
          </p>
        </div>
      </div>
    </div>
  );
}

function SummaryBlock() {
  return (
    <div className="flex gap-4">
      <img src="/guestay/hero-resort-dusk.webp" alt="" className="size-24 rounded-xl object-cover" />
      <div className="flex flex-col gap-0.5 text-sm">
        <span className="font-display text-lg font-semibold">{STAY.property}</span>
        <span className="text-muted-foreground">{STAY.address}</span>
        <span>
          {STAY.dates} ({STAY.nights} malam)
        </span>
        <span className="text-muted-foreground">Check-in mulai 14:00 · Check-out sampai 12:00</span>
      </div>
    </div>
  );
}

function StatusHeader() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
        <CircleCheckIcon className="size-6" />
      </span>
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Terkonfirmasi</h1>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          Kode pemesanan <span className="font-mono text-base font-semibold tracking-wider text-foreground">{BOOKING.code}</span>
          <CopyIcon className="size-4" />
        </p>
      </div>
    </div>
  );
}

function Payments({ paid, balance }: { paid: number; balance: number }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-semibold">Pembayaran</h2>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Total</dt>
        <dd className="text-right">{formatIdr(STAY.total)}</dd>
        <dt className="text-muted-foreground">Dibayar</dt>
        <dd className="text-right">{formatIdr(paid)}</dd>
        <dt className="font-semibold">Sisa</dt>
        <dd className="text-right font-semibold">{formatIdr(balance)}</dd>
      </dl>
      {balance > 0 && <p className="text-sm text-muted-foreground">Sisa dibayar paling lambat {STAY.balanceDue}</p>}
    </section>
  );
}

// The guest page on a phone, after the deposit: what Rina opens from her email.
export function GuestPagePhone({ property }: { property: PropertyContext }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-foreground">
      <SiteHeader property={property} compact />
      <div className="p-4">
        <section className="flex flex-col gap-5 rounded-2xl border border-border p-5">
          <StatusHeader />
          <p className="text-muted-foreground">Pemesanan Anda terkonfirmasi. Rinciannya sudah kami kirim ke {STAY.email}.</p>
          <GBtn size="lg">Lunasi sekarang</GBtn>
          <SummaryBlock />
          <section className="flex flex-col gap-2">
            <h2 className="font-semibold">Kamar</h2>
            <div className="flex flex-col gap-2 rounded-xl border p-3 text-sm">
              <div className="flex justify-between gap-3 font-medium">
                <span>Deluxe Room · Room &amp; Breakfast</span>
                <span className="whitespace-nowrap">{formatIdr(STAY.total)}</span>
              </div>
              <span className="text-muted-foreground">{STAY.guests}</span>
            </div>
          </section>
          <Payments paid={STAY.deposit} balance={STAY.balance} />
        </section>
      </div>
    </div>
  );
}

function SideCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-border p-5 text-sm">
      <h2 className="text-base font-semibold">{title}</h2>
      {children}
    </section>
  );
}

// The guest page on a laptop, after paying the balance, checking in online and booking a massage.
export function GuestPageScreen({ property }: { property: PropertyContext }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-foreground">
      <SiteHeader property={property} />
      <div className="mx-auto flex w-full max-w-5xl items-start gap-6 px-6 py-8">
        <div className="flex flex-1 flex-col gap-6">
          <section className="flex flex-col gap-6 rounded-2xl border border-border p-6">
            <StatusHeader />
            <p className="text-muted-foreground">Pemesanan Anda terkonfirmasi. Rinciannya sudah kami kirim ke {STAY.email}.</p>
            <SummaryBlock />
            <Payments paid={STAY.total} balance={0} />
          </section>
          <section className="flex flex-col gap-4 rounded-2xl border border-border p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Layanan tambahan</h2>
                <p className="text-sm text-muted-foreground">Layanan dan pengalaman untuk menginap Anda.</p>
              </div>
              <GBtn size="sm">
                <PlusIcon className="size-4" />
                Pesan layanan tambahan
              </GBtn>
            </div>
            <div className="flex flex-col gap-3 rounded-xl border p-4">
              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="font-mono font-medium">Q4ZP8NKT</span>
                  <span className="rounded-md bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">Terkonfirmasi</span>
                </span>
                <span className="font-medium">{formatIdr(726_000)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>2 × Pijat Bali 60 Menit (Dewasa) · Sel, 12 Jan 2027 13:00</span>
                <span>{formatIdr(726_000)}</span>
              </div>
              <p className="text-xs text-muted-foreground">Dibayar {formatIdr(726_000)}</p>
            </div>
          </section>
        </div>
        <aside className="flex w-80 shrink-0 flex-col gap-4">
          <SideCard title="Tamu">
            <div>
              <p>{BOOKING.guest}</p>
              <p className="text-muted-foreground">{STAY.email}</p>
              <p className="text-muted-foreground">0812 3456 7890</p>
            </div>
          </SideCard>
          <SideCard title="Check-in online">
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1">
              <dt className="text-muted-foreground">Jam kedatangan</dt>
              <dd>15:00</dd>
              <dt className="text-muted-foreground">KTP</dt>
              <dd>•••• 0042</dd>
              <dt className="text-muted-foreground">Siapa lagi yang menginap</dt>
              <dd>Andi Kusuma</dd>
            </dl>
            <GBtn variant="outline" size="sm" className="self-start">
              Ubah check-in saya
            </GBtn>
          </SideCard>
          <SideCard title="Tanya properti">
            <p className="text-muted-foreground">Pengembalian dana di luar ketentuan, tanggal lain, atau pertanyaan. Properti membalas lewat email.</p>
            <GBtn variant="outline" size="sm" className="self-start">
              Kirim permintaan
            </GBtn>
          </SideCard>
          <SideCard title="Kuitansi">
            <p className="text-muted-foreground">Semua tagihan dan pembayaran pemesanan ini, siap dicetak atau disimpan.</p>
          </SideCard>
        </aside>
      </div>
    </div>
  );
}
