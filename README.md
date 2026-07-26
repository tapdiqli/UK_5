# Best Casino Choices UK — bestcasinochoicesuk.com

Multi-page affiliate casino comparison website for the UK market, built with
Next.js (App Router), TypeScript and Tailwind CSS v4.

## Stack

- **Next.js 16** (App Router, static generation, typed routes)
- **TypeScript** (strict)
- **Tailwind CSS v4** (custom Royal Purple theme via `@theme`)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Project structure

```
src/
├── app/                      # Routes (App Router)
│   ├── page.tsx              # Home — ranked top-5 list above the fold + full list
│   ├── blog/                 # Guides & insights (full articles on one page)
│   ├── how-we-rate/          # Review methodology
│   ├── responsible-gaming/   # Safer gambling tools & help services
│   ├── about|contact/        # Company pages
│   ├── terms-and-conditions/ # Terms of use
│   ├── privacy-policy/       # Privacy (incl. cookies)
│   └── sitemap.ts, robots.ts, not-found.tsx
├── components/
│   ├── layout/               # Header (compliance strip), Footer, MobileNav, LegalShell
│   ├── brands/               # TopBrandRow, BrandStrip
│   └── ui/                   # BrandLogo, RatingStars, CtaButton, SectionHeading
├── data/
│   └── data.json             # Single source of truth for all brand/partner data
└── lib/
    ├── types.ts              # Brand / SiteData interfaces
    └── data.ts               # Typed accessors (ranking)
```

## Editing brands

All showcased brands live in `src/data/data.json`. Each entry includes the
welcome offer, wagering, payout speed, pros/cons and the affiliate `url`
(currently `#` placeholders — replace with real tracking links). Brands are
automatically ranked site-wide by their `rating`.

## Compliance notes (Google Ads / UKGC)

- 18+ and BeGambleAware.org notices are pinned in the always-visible header
  strip and repeated in the footer and next to every CTA.
- Significant offer terms (wagering, min deposit, expiry) are displayed next to
  every offer; no "risk-free" / "guaranteed win" language is used anywhere.
- Dedicated Responsible Gambling page with GamCare, GambleAware, GAMSTOP, and
  NHS clinic links; affiliate relationship disclosed in the footer, About page
  and Terms.
- Outbound casino links use `rel="sponsored nofollow"`.
