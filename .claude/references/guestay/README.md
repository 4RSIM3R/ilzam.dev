# Guestay landing page (/guestay)

Sales page for Indonesian hotel and villa owners, in Bahasa Indonesia. The
product facts come from `product-definition.md` in this folder; anything its
section 9 says is not built stays off the page or sits in the "Belum cocok
jika" list.

## For sales reps: send a personalised link

Add the prospect's property name, and optionally their domain:

```
https://ilzam.dev/guestay/?nama=Puri%20Mas%20Villas&web=purimas.com
```

- The hero says "Tamu langganan Puri Mas Villas masih booking lewat OTA?" and shows
  "Halaman ini disiapkan untuk Puri Mas Villas".
- Every product mockup uses that name and domain (browser bar, guest page,
  backoffice, search result).
- The WhatsApp button opens with "Halo, saya dari Puri Mas Villas. Saya ingin
  melihat demo Guestay." so you know which lead replied.
- WhatsApp's link preview title becomes "Guestay untuk Puri Mas Villas".
- Without `web`, the domain is made from the name (purimasvillas.com).
- The canonical URL stays /guestay/, so personalised links are not indexed
  as separate pages.

## Page order (the owner's yes, backwards)

1. Hero: outcome headline, the three parts in one picture, product facts.
2. Komisi (dark): commission shown as nights out of 30, a calculator, and
   the costs that are not on the OTA invoice.
3. Alur: one booking from Google search to the owner's morning report,
   eight steps with the matching screen.
4. Fitur: tabs per role (owner, front desk, rates, finance) with the real
   backoffice language (English).
5. Aman: six safeguards, each with a small product snippet.
6. Kecocokan: who it fits and who it does not fit yet.
7. FAQ, then the dark CTA with the four steps to start.

## Assets

Photos in `public/guestay/` are from Unsplash (free under the Unsplash
License, no attribution required): villa-twilight (Habitat 5 rendering,
Sumba), room-canopy (Ubud), room-garden (Bali), tour-rice-terrace
(Tegallalang), pool-ubud (Ubud), property-aerial (Bali). `og.jpg` is
generated from an SVG with rsvg-convert.
