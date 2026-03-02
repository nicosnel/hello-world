# CLAUDE.md — Boa Gente Lodge & Zombie Cucumber Restaurant

This file tells Claude Code everything it needs to know to work on this project effectively. Read it fully before making any changes.

---

## Project Overview

**Boa Gente Lodge** is a small, charming boutique hotel in Mozambique with a quiet garden atmosphere — mid-range, warm, and unpretentious. The attached restaurant is called **Zombie Cucumber**.

The website serves as a digital storefront (vitrine) for guests to discover the property and book rooms. Traffic is expected to be low-to-moderate. The site must feel inviting, simple, and work well on mobile (many visitors will be on phones with slower connections).

**Core goals:**
1. Present the lodge and restaurant attractively
2. Allow guests to book rooms online and pay via Stripe
3. Provide a backend admin panel for the owner to manage all bookings in one place — syncing with Booking.com, Airbnb, and Hotels.com to prevent double-bookings

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | SSR/SSG for fast loads, great for i18n, easy Vercel-style deploy on GoDaddy |
| Styling | **Tailwind CSS** | Fast, consistent, easy to maintain without a designer |
| Language | **TypeScript** | Fewer runtime bugs, better Claude Code suggestions |
| Database | **PostgreSQL** (via Supabase) | Free tier, built-in auth, real-time for booking updates |
| ORM | **Prisma** | Type-safe DB access |
| Payments | **Stripe** | Card payments, webhooks for booking confirmation |
| Channel Manager | **Lodgify or Smoobu API** | Sync with Booking.com, Airbnb, Hotels.com |
| Auth (admin) | **NextAuth.js** | Simple email/password for owner login |
| Hosting | **GoDaddy** (or export to static + GoDaddy hosting) | Owner preference |
| i18n | **next-intl** | EN + PT language support |
| Email | **Resend** | Booking confirmation emails |

> **Note for Claude Code:** Always prefer simplicity. This is a small project. Don't over-engineer. If a feature can be done with fewer files, do it that way.

---

## Project Structure

```
/
├── app/
│   ├── [locale]/             # EN + PT routing (next-intl)
│   │   ├── page.tsx          # Homepage
│   │   ├── rooms/            # Rooms listing + individual room pages
│   │   ├── restaurant/       # Zombie Cucumber restaurant page
│   │   ├── gallery/          # Photo gallery
│   │   ├── contact/          # Contact page
│   │   └── book/             # Booking flow
│   └── admin/                # Protected admin panel (no locale needed)
│       ├── dashboard/        # Overview: today's arrivals, occupancy
│       ├── bookings/         # All bookings (direct + OTA channels)
│       ├── rooms/            # Room management
│       └── settings/         # Channel manager config, Stripe keys
├── components/
│   ├── ui/                   # Generic reusable components
│   ├── booking/              # Booking widget, date picker, room selector
│   └── layout/               # Header, Footer, Nav
├── lib/
│   ├── stripe.ts             # Stripe client + helpers
│   ├── channel-manager.ts    # OTA sync logic (Booking.com, Airbnb, etc.)
│   ├── db.ts                 # Prisma client
│   └── auth.ts               # NextAuth config
├── messages/
│   ├── en.json               # English strings
│   └── pt.json               # Portuguese strings
├── prisma/
│   └── schema.prisma         # DB schema
├── public/
│   └── images/               # Hotel photos, logos
└── CLAUDE.md                 # This file
```

---

## Commands

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Run DB migrations
npx prisma migrate dev

# Generate Prisma client after schema changes
npx prisma generate

# Open Prisma Studio (visual DB browser)
npx prisma studio

# Run linter
npm run lint

# Run type check
npx tsc --noEmit
```

---

## Database Schema (Key Models)

```prisma
model Room {
  id          String    @id @default(cuid())
  name        String    // e.g. "Garden Room 1"
  description String
  pricePerNight Float
  maxGuests   Int
  images      String[]
  bookings    Booking[]
}

model Booking {
  id          String   @id @default(cuid())
  room        Room     @relation(fields: [roomId], references: [id])
  roomId      String
  guestName   String
  guestEmail  String
  checkIn     DateTime
  checkOut    DateTime
  totalPrice  Float
  status      BookingStatus @default(PENDING)
  source      BookingSource @default(DIRECT) // DIRECT | BOOKING_COM | AIRBNB | HOTELS_COM
  stripePaymentId String?
  externalId  String?  // OTA reference ID
  createdAt   DateTime @default(now())
}

enum BookingStatus {
  PENDING
  CONFIRMED
  CANCELLED
  CHECKED_IN
  CHECKED_OUT
}

enum BookingSource {
  DIRECT
  BOOKING_COM
  AIRBNB
  HOTELS_COM
}
```

---

## Key Features & How They Work

### 1. Online Booking (Direct)
- Guest selects dates → system checks availability → selects room → pays via Stripe
- On successful Stripe payment, booking is confirmed in DB and confirmation email sent via Resend
- Booking is pushed to channel manager to block those dates on OTAs

### 2. Channel Manager Sync (Anti-Double-Booking)
- Use **Smoobu** or **Lodgify** as the channel manager — they have APIs and connect to Booking.com, Airbnb, and Hotels.com natively
- When an OTA booking comes in, a webhook updates our DB and marks the room as unavailable
- Our booking widget always queries live availability before showing open dates
- This is the most critical feature — never allow a room to show as available if it's booked anywhere

### 3. Admin Panel
- Protected by NextAuth — owner logs in with email + password
- Shows all bookings from all sources in one calendar/list view
- Can manually add/edit/cancel bookings
- Can block dates (e.g. for maintenance)
- Shows basic stats: occupancy rate, revenue this month

### 4. i18n (EN + PT)
- All user-facing strings go in `messages/en.json` and `messages/pt.json`
- Language switcher in the nav
- Default language: English

---

## Coding Conventions

- **TypeScript strictly** — no `any` types
- **Components:** functional, no class components
- **File naming:** `kebab-case` for files, `PascalCase` for components
- **Imports:** use absolute paths (`@/components/...`) not relative (`../../`)
- **API routes:** all in `app/api/` using Next.js Route Handlers
- **Secrets:** never hardcode — always use `.env.local`
- **Error handling:** always handle async errors with try/catch; show user-friendly messages
- **Mobile-first:** design for mobile first, then desktop
- **Images:** use `next/image` for all images — important for performance in Mozambique (slow connections)
- **Comments:** write comments for any non-obvious logic, especially in channel-manager and booking logic

---

## Environment Variables

```env
# Database
DATABASE_URL=

# Auth
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Channel Manager (Smoobu or Lodgify)
CHANNEL_MANAGER_API_KEY=
CHANNEL_MANAGER_PROPERTY_ID=

# Email (Resend)
RESEND_API_KEY=

# App
NEXT_PUBLIC_SITE_URL=
```

---

## Design Guidelines

- **Palette:** warm earth tones — terracotta, sandy beige, deep green (garden), warm white
- **Fonts:** A readable serif for headings (e.g. Playfair Display), clean sans-serif for body (e.g. Inter)
- **Tone:** Warm, welcoming, honest. Not luxury-pretentious. Think "feel at home in Mozambique."
- **Photos:** Hero images of the garden and rooms are the most important visual asset
- **No heavy animations** — keep it fast and light for guests on mobile data

---

## Out of Scope (Do Not Build)

- Multi-property management
- Guest accounts / loyalty programs
- Dynamic pricing engine
- Mobile app
- Restaurant online ordering (just a menu page is enough)

---

## Contact & Ownership

- **Property:** Boa Gente Lodge + Zombie Cucumber Restaurant, Mozambique
- **Hosting:** GoDaddy
- **Built with:** Claude Code
