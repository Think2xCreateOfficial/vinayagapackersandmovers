# Vinayaga Packers & Movers — Website

Responsive single-page marketing website for **Vinayaga Packers & Movers** (Coimbatore, Tamil Nadu, India), built with Next.js App Router, React, TypeScript (strict mode), and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + design tokens in `src/app/globals.css`
- **Icons & Font:** `lucide-react`, `Plus Jakarta Sans` via `next/font/google`
- **Testing:** Vitest (unit tests) & Playwright (E2E + responsive visual checks)

## Project Structure

- `docs/` — PRD, Design System, Architecture, Asset Inventory, QA Checklist
- `public/images/` — SVG brand logo, quote illustration, hero truck, showcase, and service/experience photos
- `src/data/` — Single source of truth for business contact details, services, categories, FAQs, process steps, navigation, and SEO metadata
- `src/utils/` — Pure utilities for Indian phone normalization, quote form validation, and WhatsApp click-to-chat URL generation
- `src/components/` — Modular section components covering all 13 reference sections + mobile fixed bottom action bar

## Local Development & Verification

```bash
npm install
npm run dev
```

### Quality & Test Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

## Environment Variables

No secrets or database credentials are required. One optional public environment variable is supported for canonical URLs and sitemap generation once the production domain is finalized:

- `NEXT_PUBLIC_SITE_URL` — e.g. `https://www.yourdomain.com` (omit until the domain is confirmed)

## Deployment

Deploy directly to Vercel or any Node.js hosting platform supporting Next.js 15:

1. Set `NEXT_PUBLIC_SITE_URL` in the hosting environment (once confirmed).
2. Run `npm run build`.
3. Start with `npm run start` (or let Vercel handle the Next.js build output).
4. Verify `/`, `/robots.txt`, `/sitemap.xml`, and `tel:` / `mailto:` / `wa.me` links on the live URL.
