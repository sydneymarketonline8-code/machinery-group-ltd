# Machinery Group Ltd — Industrial Machinery E-Commerce Catalogue

A UK B2B industrial machinery catalogue website (enquiry-led, "price on request")
built with **Next.js 14 App Router**, **TypeScript (strict)**, **Tailwind CSS v3**,
**Supabase**, **Zustand**, **React Hook Form + Zod**, **Framer Motion**, and **Resend**.

## Features

- 🏭 Storefront: homepage, category collections (filter/sort/paginate), product
  detail pages, full-text search, wishlist, contact, about, FAQ
- 📋 Enquiry-led model — every product is "Price on Request" with quote modals
- 💚 Wishlist via Zustand (localStorage persistence, no login required)
- 🔍 Postgres full-text search with debounced autocomplete
- 📧 Resend transactional emails (customer confirmation + admin notification)
- 🔐 Admin panel: dashboard KPIs, products CRUD, **CSV bulk import**, enquiries
  management, categories overview
- 🗂️ Auto-generated enquiry references (`MGL-YYYY-NNNNN`) via Postgres sequence
- 🔎 SEO: sitemap, robots, JSON-LD (Organization, Product, FAQ), canonical URLs

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server-only; used by API routes/import) |
| `RESEND_API_KEY` | Resend API key (emails no-op if unset) |
| `RESEND_FROM_EMAIL` | Verified sender address |
| `ADMIN_EMAIL` | Where new-enquiry notifications are sent |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (used in metadata, sitemap, emails) |

### 3. Set up the database

In the Supabase SQL editor (or `supabase db push`), run in order:

1. `supabase/migrations/001_init.sql` — schema, indexes, RLS, triggers, FTS
2. `supabase/seed.sql` — all categories + 30 sample products

### 4. Create an admin user

Either register at `/register` (creates a `profiles` row with `role = 'admin'`),
or create a user in Supabase Auth and insert a matching `profiles` row:

```sql
insert into profiles (id, email, role)
values ('<auth-user-uuid>', 'you@example.com', 'admin');
```

The admin panel (`/admin/*`) is gated by middleware — unauthenticated users are
redirected to `/login`.

### 5. Run

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run typecheck
```

## Importing the full catalogue

The repo ships with a real WooCommerce export under
`machinery product cvs/`. To import all ~1,893 products:

1. Sign in to the admin panel and go to **Products → Import CSV**.
2. Drag-and-drop the CSV (columns: `ID, SKU, Name, Sale price, Categories, Images, Parent`).
3. Review the preview, then click **Import All**.

The importer parses each `Categories` path (`PARENT > Child`), creates any missing
category records, upserts products by their original WooCommerce `ID`, derives the
slug from the name, and stores the first image URL.

## Project structure

```
app/
  (storefront)/   homepage, collections, products, search, wishlist, about, contact, faq, enquiry
  (auth)/         login, register
  (admin)/        dashboard, products (+ new/[id]/import), categories, enquiries (+ [id]), settings
  api/            categories, products, search, enquiries, contact, newsletter, admin/*
components/        ui/ layout/ product/ enquiry/ admin/
lib/              supabase/ email/ utils/ queries.ts admin.ts validations.ts constants.ts
hooks/  store/  types/
supabase/         migrations/001_init.sql  seed.sql
```

## Notes

- Product images are served from the existing `machinerygroupltd.co.uk` CDN plus
  Unsplash fallbacks for the seed data; allowed hosts are configured in
  `next.config.mjs`.
- Emails are sent via Resend only when `RESEND_API_KEY` is set; otherwise the
  enquiry is still saved and the API responds normally.
- Revalidation: homepage 3600s, category pages 900s, product pages 600s.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
