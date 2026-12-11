# Cheav Sarin Portfolio

Personal developer portfolio for **Cheav Sarin** (Software Developer, Backend/Full-Stack, Phnom Penh).

This repository is a clean, production-ready foundation built with Next.js 16 App Router, TypeScript, Tailwind CSS, shadcn/ui, next-intl, next-themes, Motion, and Lucide React. It includes the required architecture, bilingual routing, theme/language switching, and minimal placeholders. Portfolio content is intentionally left mostly empty until real data is added.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI:** shadcn/ui
- **Internationalization:** next-intl
- **Theme:** next-themes (Light / Dark / System)
- **Animation:** Motion
- **Icons:** Lucide React
- **Package manager:** npm

## Features Implemented

- Localized routes: `/en`, `/km`, `/en/projects`, `/km/projects`, `/en/projects/[slug]`, `/km/projects/[slug]`
- English default locale with Khmer support
- Light/Dark/System theme toggle with persistent preference and no-flash hydration setup
- Geist for English and Noto Sans Khmer for Khmer
- Responsive layout shell with navbar, mobile menu, footer, skip link, and back-to-top button
- Minimal placeholder home hero and projects page
- Centralized site config, TypeScript types, and data files
- SEO basics: localized metadata, sitemap, robots
- Cache Components-compatible structure

## Project Structure

```text
portfolio/
├── public/
│   ├── certificates/
│   ├── documents/
│   ├── icons/
│   ├── illustrations/
│   ├── images/
│   │   └── profile/
│   └── projects/
│       ├── apilens/
│       ├── ecommerce/
│       └── game-topup/
├── messages/
│   ├── en.json
│   └── km.json
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── projects/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── not-found.tsx
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── providers/
│   │   ├── sections/
│   │   └── ui/
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   ├── hooks/
│   ├── i18n/
│   ├── lib/
│   ├── types/
│   └── proxy.ts
├── .prettierrc
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

## Folder Responsibilities

- `public/` - Static assets (images, icons, documents, certificates, project media).
- `messages/` - Locale dictionaries for English and Khmer.
- `src/app/` - App Router routes, layouts, metadata routes, and global styles.
- `src/components/layout/` - Shared layout shell components (navbar, footer, container, mobile menu).
- `src/components/sections/` - Page section components/placeholders (hero, about, projects, etc.).
- `src/components/common/` - Reusable UI building blocks (cards, switchers, social links, animation helpers).
- `src/components/providers/` - App-level providers (theme provider).
- `src/components/ui/` - shadcn/ui primitives.
- `src/config/` - Centralized site identity and configuration.
- `src/data/` - Typed portfolio content/data sources (currently mostly empty placeholders).
- `src/i18n/` - next-intl routing, navigation, and request configuration.
- `src/hooks/` - Reusable client hooks.
- `src/lib/` - Shared utilities.
- `src/types/` - TypeScript interfaces/types for portfolio data.
- `src/proxy.ts` - next-intl middleware/proxy integration.

## Architecture Notes

- **App Router + localized root layout:** `src/app/[locale]/layout.tsx` is the root layout and provides fonts, theme provider, next-intl provider, metadata, and shared UI shell.
- **Server Components by default:** Most components are server components; interactive pieces (`"use client"`) are limited to switchers, menus, hooks, and motion wrappers.
- **Centralized content/config:** Site identity lives in `src/config/site.ts`; portfolio data is typed in `src/types/portfolio.ts` and stored in `src/data/*.ts`.
- **i18n:** Uses next-intl routing/navigation/request config with locale-prefixed routes and cookie-based locale preference.
- **Cache Components:** `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Dynamic project detail route uses runtime param resolution with `<Suspense>` and does not use `generateStaticParams` because project data is currently empty.
- **No fake personal data:** Only confirmed identity details are included. Experience, projects, certificates, achievements, and contact details remain empty placeholders.

## Getting Started

### Prerequisites

- Node.js `>=20.9.0`
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to the default locale route (`/en`).

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Run ESLint with fixes
npm run typecheck    # Run TypeScript checks
npm run format       # Format files with Prettier
npm run format:check # Check formatting
```

## Environment Variables

Create a `.env.local` file for production/local configuration as needed:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

- `NEXT_PUBLIC_SITE_URL` - Canonical site URL used by metadata, sitemap, and robots. Defaults to `http://localhost:3000`.

## Adding Real Portfolio Data

1. **Site identity & links:** Update `src/config/site.ts`.
2. **Profile content:** Update `src/data/profile.ts`.
3. **Projects:** Add real project entries in `src/data/projects.ts` (slugs, localized text, stack, links, images).
4. **Experience/Education/Skills/Services/Certificates/Achievements:** Fill the corresponding files in `src/data/`.
5. **Translations:** Update `messages/en.json` and `messages/km.json` for any new UI text.
6. **Assets:** Place images/documents in the appropriate `public/` subfolders and reference them from data files.
7. **Sections:** Replace placeholder section components in `src/components/sections/` and compose them in `src/app/[locale]/page.tsx`.

## Verification

Run before deploying:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Recommended Next Step

Add real portfolio content starting with `src/data/profile.ts`, `src/data/projects.ts`, and corresponding assets in `public/`, then compose the placeholder sections into `src/app/[locale]/page.tsx` for a complete homepage.
# Portfolio-SARIN
