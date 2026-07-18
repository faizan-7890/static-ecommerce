# Static House

A demo e-commerce storefront — a small record shop selling vinyl reissues, turntables, and audio accessories. Built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's in here

- **Catalog** — `/catalog`, filterable by category, sortable by price, backed by `lib/products.ts` (mock data standing in for a database).
- **Product detail** — `/catalog/[slug]` — specs, tracklist (for vinyl), related items.
- **Cart** — `/cart` — client-side state via React Context, persisted to `localStorage`.
- **Checkout** — `/checkout` — shipping form, posts to `/api/orders`.
- **API routes** — `app/api/products` (GET) and `app/api/orders` (POST) simulate a backend: the order route recomputes totals server-side rather than trusting client-sent prices.
- **Cover art** — generated as SVG per product (`components/CoverArt.tsx`) from a two-color palette + catalog number, so there's no dependency on stock photography.

## Swap in a real backend

Replace `lib/products.ts` with calls to a real database/API, and point `app/api/orders/route.ts` at real order storage + payment. The cart and UI layer don't need to change — they already go through the `/api/*` routes.

## Notes

- Fonts are self-hosted via `@fontsource` packages (Fraunces, IBM Plex Mono, Inter) rather than fetched from Google Fonts at build time, so builds work offline / behind restricted networks.
- No real payment or shipping integration — checkout is a working mock flow (validates input, computes totals, returns an order id).
