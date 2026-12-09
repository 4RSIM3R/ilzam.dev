# Guestay — Product Definition

> Pasted by the user on 2026-12-06. Source of truth for every claim on /guestay.
> For marketing and sales. Plain language, no tech terms needed.
> Written 29 Nov 2026 from the code as it is today. Section 9 lists
> what you must **not** promise yet. Read it before you pitch.

---

## 1. The pitch

**10 seconds**
> Guestay gives a hotel or villa group its own booking website and the
> system to run the property behind it. Guests book and pay direct, and
> the group stops paying OTA commission on every stay.

**30 seconds**
> Most small hotel and villa groups in Indonesia depend on Traveloka,
> Agoda or Booking.com, and pay 15–25% on every booking. Guestay is their
> own branded booking site, in Indonesian and English, with a self-service
> page for each guest and a backoffice for the front desk and the finance
> team. One system covers rooms, prices, bookings, payments, add-ons like
> tours and spa, and hotel-standard accounting reports for every property.

**Bahasa Indonesia**
> Guestay adalah website booking milik hotel/villa Anda sendiri, lengkap
> dengan sistem operasional di belakangnya. Tamu pesan dan bayar langsung
> ke Anda, tanpa komisi OTA. Satu sistem untuk kamar, harga, reservasi,
> pembayaran, add-on (tur, spa, antar-jemput), dan laporan keuangan hotel
> untuk semua properti Anda.

---

## 2. Who it is for

| Good fit | Not a fit (today) |
|---|---|
| A company that owns or runs **2 to N** hotels, villas, resorts or guesthouses | A marketplace that lists many unrelated owners |
| An owner who wants **direct bookings** as a sales channel next to the OTAs | An owner who wants Guestay to push rooms to OTAs (no channel manager yet) |
| Indonesian properties with local and foreign guests | Properties outside Indonesia (tax and payments are built for Indonesia) |
| Teams that want one simple system instead of spreadsheets and WhatsApp | Large chains that need a full enterprise PMS |

**One installation serves one company.** Each client gets its own site
and its own data. Guestay is not a shared marketplace.

Supported property types: **Villa, Hotel, Resort, Guesthouse.**

---

## 3. The problem we solve

```
 TODAY (without Guestay)                 WITH GUESTAY
 Guest ─► OTA ─► Owner                   Guest ─► Owner's own website ─► Owner
          └─ 15–25% commission                     └─ no commission
          └─ OTA owns the guest's contact          └─ owner keeps the guest
          └─ bookings in WhatsApp / Excel          └─ every booking in one system
          └─ accounting done by hand later         └─ ledger and reports run by themselves
```

---

## 4. What Guestay is: three parts

1. THE WEBSITE (for travellers): browse properties, search dates & guests, book & pay, tours/spa/add-ons, blog/offers/cities.
2. THE GUEST PAGE (for guests who booked): see and pay the booking, online check-in, order add-ons, cancel/receipt/review, optional guest account.
3. THE BACKOFFICE (for the owner's staff): dashboard of today, front desk & room chart, prices & availability, payments & refunds, accounting & reports.

---

## 5. Key selling points

1. **Your brand, your site.** Logo, hero photo, brand colour, tagline and "why book direct" perks are all set from the backoffice. No developer needed.
2. **The price never jumps at checkout.** Every price shown already includes tax and service charge.
3. **Guests don't need an account to book.** Name and email, then a secure link to manage the booking. An account is optional.
4. **A room can't be sold twice.** The system blocks double bookings for the same room and night, even when many guests book at once.
5. **Sell more than rooms.** Tours, theme park tickets, spa, airport pickup, extra breakfast. With a stay or on their own.
6. **Two languages.** Indonesian by default, English at `/en`.
7. **Built for search engines.** Clean page addresses, a sitemap, Google rich results data, a blog, and pages for each city and each offer.
8. **Accounting runs by itself.** Every charge and payment is posted to a proper double-entry ledger. The night audit closes the day automatically, and reports are ready for the accountant.
9. **One system, many properties.** One login, a switch between properties, and staff limited to the properties they work at.

---

## 6. Features by who uses them

### 6.1 For the traveller (public website)
- Home page with search: destination, dates, number of guests.
- Search results showing properties with an all-in price per stay.
- Property page: photo gallery, description, amenities, house rules, what's nearby, an "Open in Maps" link, reviews, and every room type with its rates.
- Clear rate choices: room only or with breakfast, half board, full board; refundable or not; pay now, pay a deposit, or pay at the property.
- Leisure page (`/leisure`): every tour and add-on, with which properties offer it. Each one also has its own page.
- Destination pages (`/destination/{city}`), offer pages (`/offer/{code}`), blog with RSS.
- Promo codes at checkout. Gift vouchers, sold online and at the desk.
- Contact form and a WhatsApp chat button.
- Find my booking: enter the booking code and email, get a fresh link.
- Cookie banner; Google Analytics and Meta Pixel load only after consent.
- Bot protection on checkout (available; must be switched on, see section 9).

Booking journey: Search → Property → Pick a rate → Checkout (promo code, guest details) → Pay → Confirmation email (secure link to the guest page).

### 6.2 For the guest after booking
Everything works from the link in the confirmation email. A guest account adds a list of all their bookings.
- See the booking, what is paid, and what is still due. Pay the balance online.
- Online check-in: fill in ID (KTP, passport, SIM) before arrival.
- Order add-ons for the stay: tours, transfers, spa, with time slots.
- Ask a question or send a request to the hotel.
- Cancel with a clear preview of any fee first.
- Use a gift voucher to pay. Download a receipt (same as the front desk prints). Write a review after the stay.
- Account extras: two-factor login, data download, account deletion.

Emails: booking confirmation (or "confirm your booking" for pay-at-property), deposit balance reminder, pre-arrival and post-stay messages (owner can switch off), cancellation notice, refund sent, answer to their question, gift voucher issued.

### 6.3 For the owner and marketing
- Website settings: name, tagline, logo, hero image, brand colour, perks, About/Privacy/Terms, social links, WhatsApp number and message, SEO title and description, Google Analytics, Meta Pixel, Search Console. Guest-facing text in both languages.
- Promo codes: percent or fixed, valid dates, minimum nights, usage limit, public or private.
- Reviews: approval, staff testimonials, feature the best, reply.
- Blog with rich-text editor. Gift vouchers: sell, track balance, expiry.
- Landing-page report: which page brought each booking.
- Alert emails to the owner for new bookings, add-on orders, guest requests, reviews, guest cancellations and late payments.

### 6.4 For the front desk
- Dashboard: today's arrivals, departures, in-house guests, rooms sold, and a "needs attention" list for all properties.
- Availability calendar across properties. Arrival and departure lists, and a room chart (tape chart).
- Room work: assign, move, change room type, change dates, check in, check out, no-show (with a fee preview).
- Housekeeping: clean or dirty per room.
- Take bookings by phone, walk-in or backoffice. Multi-room bookings are made here.
- Extras at the desk: minibar, laundry, early check-in, late check-out, damage, discounts (needs permission), company billing.
- Security deposits. Payments: cash, bank transfer, card, card terminal, QRIS, e-wallet, virtual account, voucher.
- Refunds: record and mark paid. Print receipt and registration card.
- Guest profiles and history. Maintenance tasks, lost and found. Room blocks.

### 6.5 For revenue and pricing
- Room types: capacity, beds, size, photos, extra-adult and extra-child prices.
- Rate plans: meals, refundable or not, free-cancellation days, cancellation fee, payment rule (full prepayment, deposit, pay at property), minimum nights, booking window. Duplicate in one click.
- Rate calendar: price per night, min and max stay, closed to arrival, closed to departure, stop sell.
- Add-ons: per item/person/night/stay; adult and child prices; unlimited, daily or time-slot capacity. Sold with a stay, on its own, or both.

### 6.6 For finance and accounting
- Double-entry ledger with a chart of accounts; every charge, payment and refund posted automatically.
- Night audit closes each business day by itself.
- Indonesian tax: PBJT on accommodation and food, plus a service charge per property.
- Company accounts (city ledger).
- Daily health checks on inventory and ledger (report only, never change data).
- 11 reports, CSV export: Daily revenue (ADR, RevPAR), Occupancy, On the books, Cashier, Tax summary, Guest ledger, Advance deposits, Balances due, Cancellations, Trial balance, Landing pages.

### 6.7 For admins
Users, roles and detailed permissions; per-property access; two-factor login for staff; activity log.

---

## 7. Payments
- Online payments through Indonesian gateways. Built: Midtrans, DOKU, Duitku, doit. One active at a time.
- Guest pays on the gateway's page: QRIS, e-wallet, virtual account or card.
- The hotel pays the gateway fee (Bank Indonesia forbids surcharges on QRIS and cards; keeps the all-in price promise).
- Late payments are never lost: restored if the room is free, otherwise recorded as owed back with a staff alert.
- Refunds are paid by staff outside the system. Guest sees "on its way" then "sent".

---

## 9. Do NOT promise these yet

| Topic | The truth today |
|---|---|
| Sync with Traveloka / Agoda / Booking.com (channel manager, iCal) | Not built. OTA bookings entered by hand. |
| Automatic WhatsApp messages | Not built. Only a click-to-chat button. Automatic messages go by email. |
| Online payment live today | Four gateways built and unit-tested, none run against a sandbox yet. No go-live date without the tech team. |
| Several rooms in one online booking | Website books one room per booking. Multi-room by front desk. |
| Automatic refunds | Paid by hand. |
| Card guarantee for pay-at-property | Not built. Confirmed by email instead. |
| Member prices, loyalty points, crossed-out prices | Not built. |
| Backoffice in Indonesian | Backoffice is English only. Website and guest page are ID and EN. |
| Bot protection on checkout | Built but switched off until keys are set up. |
| Many unrelated owners on one platform | One installation serves one company. |
| Vendor commission on tours | Not built. |

---

## 10. Common questions
- "Why not just stay on Traveloka?" Keep it. Guestay adds a channel where you keep the full price and the guest's contact.
- "Do my guests have to register?" No.
- "Is paying without an account safe?" Every guest link is signed and expires a week after check-out. A lost link can be re-sent to the booking email only.
- "Will the price change at checkout?" No.
- "Can my staff see every property?" Only the ones you give them.
- "Can I sell a tour to someone who isn't staying with us?" Yes.
- "What about my accountant?" Double-entry ledger; CSV exports including trial balance and monthly tax summary.
