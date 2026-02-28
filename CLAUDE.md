# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

India Learns is a premium marketing/landing page website built with React + TypeScript + Vite, originally exported from a Figma Make file. It is a fully static, single-page application with no routing, no backend, no database, and no authentication.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start Vite dev server
- `npm run build` — production build to `/dist`

No test runner or linter is configured.

## Architecture

**Entry flow:** `index.html` → `src/main.tsx` → `src/app/App.tsx`

App.tsx renders sections top-to-bottom in this order:
1. AdaptedHeroSection (hero + navbar with glass morphism)
2. CareerEngine
3. PremiumLogoSection
4. PremiumCardsSection
5. RoadmapTimeline (complex animated timeline with 7-layer background)
6. ThreePanelMomentum
7. MathematicsOfAmbition
8. ProofInOutcomes
9. PremiumFAQ
10. CTASection
11. Footer

**Key directories:**
- `src/app/components/` — main section components
- `src/app/components/ui/` — shadcn/ui components (50+, Radix-based)
- `src/app/components/figma/` — Figma-specific utilities (ImageWithFallback)
- `src/imports/` — SVG assets as TypeScript files
- `src/styles/` — CSS: `index.css` (entry), `fonts.css` (Google Fonts), `tailwind.css` (Tailwind v4 config), `theme.css` (design tokens + keyframes)

**Path alias:** `@/` maps to `./src/`

## Tech Stack & Conventions

- **Tailwind CSS v4** with `@import 'tailwindcss' source(none)` syntax
- **Animation:** `motion/react` (NOT `framer-motion`) — use `import { motion } from 'motion/react'`
- **Scroll animations:** `useScroll` and `useTransform` from `motion/react`
- **UI primitives:** shadcn/ui (Radix UI underneath)
- **Icons:** lucide-react
- **No state management library** — React hooks only (useState, useRef, useEffect)

## Design System

**Brand colors (defined in `src/styles/theme.css`):**
- Primary Blue (Royal Blue): `#0038BC` / `var(--royal-blue)`
- Primary Orange (Carrot): `#EF8F00` / `var(--carrot)`
- Light Gray (Platinum): `#EEEEEE` / `var(--light-gray)`

**Typography:**
- Serif: Playfair Display (`var(--font-serif)`)
- Sans: Inter (`var(--font-sans)`)

**Visual style:** Heavy use of backdrop-filter blur (glass morphism), layered gradients, complex box-shadows, and staggered entrance animations.

## Asset Handling

Image assets use Figma's `figma:asset/` import scheme. When adding real images, replace these imports with actual file paths (e.g., `/images/hero.png`). SVG assets live in `src/imports/` as TypeScript files exporting SVG strings, not as `.svg` files.
