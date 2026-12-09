// Guestay: Direct Booking Engine, Front Office PMS, and Hotel Accounting
// for hotel & villa groups in Indonesia. Copy is written strictly for busy
// decision-makers (Owners, GMs, Finance leads): concise, scannable, business-
// outcome focused, zero developer jargon, zero em-dashes, and 100% honest to
// .claude/references/guestay/product-definition.md.

export const WHATSAPP_NUMBER = '6281217141850'

export const CONTACT_EMAIL = 'ilzammulkhaq85@gmail.com'

export const OTA_COMMISSION = { min: 15, max: 25, typical: 20 }

const idr = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export const formatIdr = (amount: number) => idr.format(amount)

export interface PropertyContext {
  name: string
  domain: string
  custom: boolean
}

export const DEFAULT_PROPERTY: PropertyContext = {
  name: 'Properti Anda',
  domain: 'properti-anda.com',
  custom: false,
}

const clean = (value: string | null, max: number) =>
  (value ?? '')
    .replace(/[\u0000-\u001f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

export function resolveProperty(params: URLSearchParams): PropertyContext {
  const name = clean(params.get('nama'), 40)
  if (!name) return DEFAULT_PROPERTY
  const web = clean(params.get('web'), 60)
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
  const slug = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '')
  return { name, domain: web || `${slug || 'villa'}.com`, custom: true }
}

export function whatsappUrl(property: PropertyContext) {
  const message = property.custom
    ? `Halo, saya dari ${property.name}. Saya mau jadwalin demo Guestay.`
    : 'Halo, saya mau jadwalin demo Guestay untuk properti kami.'
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const FACTS = [
  { value: '0%', label: 'komisi OTA untuk direct booking dari website resmi' },
  { value: '4', label: 'payment gateway lokal: Midtrans, DOKU, Duitku, doit' },
  { value: '11', label: 'laporan hotel siap Excel, dari ADR sampai laporan pajak' },
  { value: '100%', label: 'domain, merek, dan database tamu milik grup Anda' },
]

export const DIRECT_SHARES = [
  { value: 10, label: '10% tamu' },
  { value: 20, label: '20% tamu' },
  { value: 30, label: '30% tamu' },
]

export const OTA_COST_SOURCE = {
  label: 'Fortune Indonesia, 2024',
  url: 'https://www.fortuneidn.com/business/pelaku-usaha-hotel-nilai-promo-ota-bisa-jadi-bumerang-bagi-bisnis-00-xkln4-djsynr',
}

export type ShowcaseTabId = 'website' | 'portal' | 'frontoffice' | 'rates' | 'reports'

export interface ShowcaseTab {
  id: ShowcaseTabId
  label: string
  headline: string
  points: string[]
  urlPath: string
}

export const PRODUCT_TABS: ShowcaseTab[] = [
  {
    id: 'website',
    label: 'Website Resmi',
    headline: 'Website booking dengan merek Anda sendiri, dalam bahasa Indonesia dan Inggris.',
    points: [
      'Ganti foto, logo, warna merek, dan promo langsung dari backoffice.',
      'Harga langsung tampil Nett (all-in PBJT & Service Charge).',
      'Tampilkan benefit khusus pesan langsung seperti free late check-out atau antar-jemput.',
    ],
    urlPath: '',
  },
  {
    id: 'portal',
    label: 'Portal Tamu',
    headline: 'Tamu bayar sisa DP, check-in online, dan pesan spa tanpa wajib bikin akun.',
    points: [
      'Tamu terima link aman lewat email begitu reservasi terkonfirmasi.',
      'Isi jam datang dan KTP sebelum tiba, langsung siap di meja Front Office.',
      'Tamu bisa tambah spa, tur, atau cetak kuitansi resmi langsung dari ponsel.',
    ],
    urlPath: '/pemesanan/K7QM4XRP',
  },
  {
    id: 'frontoffice',
    label: 'Front Office & HK',
    headline: 'Tape chart, status kamar Housekeeping, dan Guest Folio dalam satu layar.',
    points: [
      'Geser kamar, ubah tanggal, dan pantau kamar Clean, Dirty, atau sedang perbaikan.',
      'Catat walk-in, rombongan multi-kamar, minibar, laundry, sampai deposit villa.',
      'Terima tunai, transfer, EDC, QRIS, VA, hingga voucher dan cetak kuitansi.',
    ],
    urlPath: '/backoffice/front-desk',
  },
  {
    id: 'rates',
    label: 'Atur Tarif',
    headline: 'Kendali penuh atas harga weekend, Peak Season, dan kuota add-on.',
    points: [
      'Ubah tarif banyak tanggal sekaligus untuk long weekend atau musim liburan.',
      'Atur paket sarapan, min stay, Stop Sell, promo code, hingga harga extra guest.',
      'Jual spa, tur, dan gift voucher lengkap dengan kuota per jam.',
    ],
    urlPath: '/backoffice/rates',
  },
  {
    id: 'reports',
    label: 'Laporan & Pajak',
    headline: 'Tutup hari otomatis setiap malam, laporan siap dibuka di Excel.',
    points: [
      'Night Audit jalan sendiri tiap pukul 02.00 untuk semua cabang properti.',
      'PBJT, Service Charge, dan tagihan corporate (City Ledger) langsung terpisah rapi.',
      '11 laporan siap unduh ke Excel: Daily Revenue, ADR, RevPAR, Kasir, dan Pajak.',
    ],
    urlPath: '/backoffice/reports',
  },
]

export const OUTCOMES = [
  {
    who: 'Owner & Direktur',
    title: 'Margin lebih sehat, kontrol penuh semua cabang.',
    points: [
      'Repeat guest dan follower Instagram bayar langsung ke rekening Anda tanpa potongan 20%.',
      'Pantau okupansi, omzet harian, dan sisa DP semua properti dari satu dashboard.',
      'Database tamu (riwayat menginap, VIP, hingga daftar blacklist) tetap milik Anda.',
    ],
  },
  {
    who: 'GM & Front Office',
    title: 'Operasional rapi tanpa overbooking saat ramai.',
    points: [
      'Kamar otomatis terkunci begitu dipesan sehingga tidak ada kamar terjual dobel.',
      'Jadwal kamar, Housekeeping, deposit villa, dan permintaan tamu tercatat di satu tempat.',
      'Hak akses staf dipisah per cabang agar tiap tim fokus pada propertinya sendiri.',
    ],
  },
  {
    who: 'Accounting & Finance',
    title: 'Closing bulanan cepat, angka selalu seimbang.',
    points: [
      'Setiap transaksi folio, diskon, deposit, dan refund langsung masuk pembukuan otomatis.',
      'Pemisahan PBJT akomodasi/F&B dan Service Charge sudah mengikuti standar hotel Indonesia.',
      'Piutang corporate (City Ledger) dan 11 laporan keuangan siap ekspor ke Excel kapan saja.',
    ],
  },
]

export const START_STEPS = [
  {
    title: 'Chat singkat di WhatsApp',
    body: 'Ceritakan jumlah properti, kota, dan alur reservasi tim Anda saat ini.',
  },
  {
    title: 'Demo langsung 15 menit',
    body: 'Kami tunjukkan alurnya dari website tamu sampai laporan keuangan sesuai tipe properti Anda.',
  },
  {
    title: 'Setup & uji pembayaran',
    body: 'Sistem dipasang khusus untuk grup Anda, diuji dengan akun gateway Anda, lalu siap terima booking.',
  },
]

// Concise, high-signal answers to the 5 questions decision-makers actually ask before booking a demo.
export const FAQS = [
  {
    question: 'Apakah kami harus berhenti dari Traveloka, Agoda, atau Booking.com?',
    answer:
      'Tidak. Tetap gunakan OTA untuk menjangkau tamu baru. Guestay berjalan berdampingan sebagai website resmi Anda agar tamu repeat dan follower Instagram bisa langsung memesan tanpa komisi 15 sampai 25%.',
  },
  {
    question: 'Pembayaran online menggunakan apa saja?',
    answer:
      'Guestay mendukung Midtrans, DOKU, Duitku, dan doit (QRIS, Virtual Account, e-wallet, dan kartu). Sebelum dibuka ke tamu, pembayaran kita uji langsung menggunakan akun merchant gateway milik properti Anda.',
  },
  {
    question: 'Bagaimana reservasi yang masuk dari OTA dicatat?',
    answer:
      'Saat ini belum ada sinkronisasi otomatis ke OTA, sehingga reservasi OTA dicatat oleh tim Front Office di backoffice. Begitu dicatat, kamar langsung terkunci di website dan otomatis masuk ke jadwal kamar serta laporan.',
  },
  {
    question: 'Apakah menu staf tersedia dalam bahasa Indonesia?',
    answer:
      'Website booking dan portal tamu sudah dwibahasa (Indonesia dan Inggris). Untuk backoffice staf saat ini berbahasa Inggris, persis seperti tampilan pratinjau di halaman ini.',
  },
  {
    question: 'Apakah cocok untuk grup yang punya lebih dari satu hotel atau villa?',
    answer:
      'Justru itu tujuan utamanya. Satu sistem bisa mengelola beberapa properti sekaligus dengan tarif, pajak, dan hak akses staf yang terpisah per cabang, namun pemilik tetap melihat ringkasan seluruh grup di satu dashboard.',
  },
]
