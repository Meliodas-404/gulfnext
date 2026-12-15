# GulfNext Digital

Marketing website for **GulfNext Digital**, a GCC technology company for AI, software, cloud and cybersecurity, with three in-house platforms: **Joya**, **Business Brain** and **Beto**.

![GulfNext Digital](public/og.jpg)

| | |
|---|---|
| **Version** | 1.2.0 |
| **Stack** | Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 |
| **Motion** | Lenis · GSAP ScrollTrigger · Motion (Framer Motion) · three.js |
| **Design source** | Paper file `Gulf Next`, page "01 · Website (all screens)" |
| **Accessibility** | WCAG 2.2 AA, dark and light themes |

## Features

- 18 pages copied 1:1 from the Paper design and made responsive (360px phones up to 4K screens)
- Dark and light themes, saved per visitor, no flash on load, follows the system setting by default
- Smooth scrolling (Lenis) synced with GSAP ScrollTrigger: fade-up reveals, parallax, count-up stats, words that light up as you scroll
- An interactive 3D glass chevron (three.js), lazy-loaded only on capable desktops
- A loading animation (the chevron draws itself) that plays once per session
- A PDPL-friendly cookie banner with Accept all, Necessary only and per-category preferences
- Magnetic buttons, an animated mega menu, a hide-on-scroll nav and a footer wordmark that glows under the cursor
- SEO: per-page metadata, canonical and hreflang links, Open Graph, JSON-LD (Organization, FAQPage, Article, JobPosting, SoftwareApplication, BreadcrumbList), `sitemap.xml` and `robots.txt`
- Performance: static pages, WebP assets (3.7 MB in total), `next/image` responsive sizes, three.js loaded in a separate chunk on demand

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
```

Requires Node 20 or newer.

### Assets

Design images come from the Paper file. To fetch and re-optimise them:

```bash
./scripts/fetch-assets.sh   # download into public/img
node scripts/optimize.mjs   # convert PNG to WebP (max 2000px wide)
```

## Project structure

```
src/
  app/                    routes (one folder per page)
    layout.tsx            fonts, theme script, Nav, Footer, Preloader, Cookies, SmoothScroll
    page.tsx              Home
    services/ industries/ about/ contact/ partners/ legal/ thank-you/ ar/
    platforms/{joya,business-brain,beto}/
    case-studies/ insights/ careers/   (index + detail)
    sitemap.ts robots.ts not-found.tsx
  components/
    ui.tsx                Button, TextLink, Eyebrow, SectionHead, Chip
    brand.tsx             Chevron, Logo, Rosette (Arabic pattern)
    Nav.tsx Footer.tsx Preloader.tsx CookieBanner.tsx JsonLd.tsx
    motion/               SmoothScroll (Lenis + GSAP), Words
    three/                GlassChevron (three.js), LazyChevron
  content/                case studies, insights, jobs data
  lib/                    site config, SEO helpers
public/img/               optimised WebP design assets
docs/ARCHITECTURE.md      architecture and diagrams
CONVENTIONS.md            build conventions (tokens, motion, a11y, SEO)
```

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the diagrams.

```mermaid
flowchart LR
  U[Visitor] --> N[Next.js static pages]
  N --> L[Root layout]
  L --> NAV[Nav + Mega menu]
  L --> PG[Page sections]
  L --> FT[Footer]
  L --> SS[SmoothScroll: Lenis + GSAP]
  PG -->|data-reveal / data-count / data-parallax| SS
  PG -->|lazy, desktop only| T3[three.js glass chevron]
  L --> CK[Cookie consent]
  L --> PL[Preloader]
```

## Design tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#05070D` | `#FFFFFF` | Page background |
| `--surface` | `#0A0F1A` | `#F3F7FB` | Cards, alternate sections |
| `--text` | `#FFFFFF` | `#05070D` | Headings |
| `--accent` | `#45B1E5` | `#0A5AAD` | Blue text (AA in both themes) |
| `--primary` | `#45B1E5` | `#45B1E5` | Buttons and fills |
| Radius | 2px | 2px | Everywhere |

Fonts: Montserrat (display), Inter (body), IBM Plex Mono (labels), IBM Plex Sans Arabic (Arabic).

## Accessibility

- Contrast meets AA for all text in both themes (separate accent text token)
- Skip link, visible focus rings, keyboard-operable menus, tabs, accordions and toggles
- `prefers-reduced-motion` disables smooth scroll, 3D and reveals
- Touch targets of at least 44px on touch devices
- Semantic landmarks, one h1 per page, alt text on all images

## Versioning

[Semantic Versioning](https://semver.org). See [CHANGELOG.md](CHANGELOG.md). Releases are tagged `vMAJOR.MINOR.PATCH`.

## License

Proprietary. © GulfNext Digital. All rights reserved.
