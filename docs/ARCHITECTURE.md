# Architecture

## 1. System overview

```mermaid
flowchart TB
  subgraph Build["Build time (next build)"]
    P[Paper design file] -->|1:1 conversion| SRC[src/app routes]
    A[scripts/fetch-assets.sh] --> IMG[public/img WebP]
    SRC --> SSG[Static HTML + JS chunks]
    IMG --> SSG
    SEO[sitemap.ts / robots.ts / metadata] --> SSG
  end
  subgraph Runtime["Browser"]
    SSG --> HTML[Prerendered HTML, readable without JS]
    HTML --> HYD[React hydration]
    HYD --> MOT[Motion layer]
    HYD --> UI[Interactive islands: nav, tabs, filters, forms]
    MOT --> LEN[Lenis smooth scroll]
    MOT --> GS[GSAP ScrollTrigger]
    MOT --> FM[Motion / Framer Motion]
    HYD -.idle, desktop, no reduced motion.-> T3[three.js chunk]
  end
```

## 2. Layout and component tree

```mermaid
flowchart TB
  RL[RootLayout] --> TS[Inline theme script]
  RL --> JL[Organization JSON-LD]
  RL --> SK[Skip link]
  RL --> PRE[Preloader]
  RL --> SM[SmoothScroll]
  RL --> NAV[Nav]
  NAV --> MM[MegaMenu]
  NAV --> TT[ThemeToggle]
  NAV --> MOB[Mobile menu]
  RL --> MAIN["main#main → page.tsx"]
  MAIN --> SEC[Sections built from ui.tsx + brand.tsx]
  SEC --> BTN[Button: magnetic hover]
  SEC --> RO[Rosette]
  SEC --> LZ[LazyChevron → GlassChevron]
  RL --> FT[Footer: glow wordmark]
  RL --> CB[CookieBanner]
```

## 3. Scroll animation pipeline

```mermaid
sequenceDiagram
  participant R as Route change
  participant S as SmoothScroll
  participant L as Lenis
  participant G as GSAP ticker
  participant T as ScrollTrigger
  R->>S: pathname changes
  S->>L: scrollTo(0)
  S->>T: batch [data-reveal]
  S->>T: create parallax / count / words triggers
  loop every frame
    G->>L: raf(time)
    L->>T: scroll event → update()
    T-->>R: animate elements in view
  end
  R->>S: unmount → ctx.revert()
```

Elements opt in through data attributes, so pages stay as server components:

| Attribute | Effect |
|---|---|
| `data-reveal` | Fade up with stagger when entering the viewport |
| `data-parallax="0.15"` | Vertical parallax at the given speed |
| `data-count="38" data-suffix="%"` | Count-up number |
| `data-words` + `[data-w]` | Words light up as you scroll |

## 4. Theming

```mermaid
flowchart LR
  LS[localStorage gn-theme] --> SC{Theme script before paint}
  OS[prefers-color-scheme] --> SC
  SC --> HT["html[data-theme]"]
  HT --> CSS[CSS variables in globals.css]
  CSS --> TW["Tailwind @theme inline: bg-bg, text-fg, text-accent …"]
  TG[ThemeToggle] --> HT
  TG --> LS
```

## 5. Consent flow

```mermaid
stateDiagram-v2
  [*] --> NoChoice
  NoChoice --> Banner: after 2.2s
  Banner --> Saved: Accept all
  Banner --> Saved: Necessary only
  Banner --> Preferences: Preferences
  Preferences --> Saved: Save choices
  Saved --> Preferences: Footer "Cookies" link (gn:cookies event)
```

## 6. Performance budget

| Item | Approach |
|---|---|
| HTML | Static prerender for every route |
| Images | WebP, max 2000px, `next/image` responsive `sizes`, only the hero image uses `priority` |
| Fonts | `next/font`, self-hosted, `display: swap`, limited weights |
| three.js | Separate dynamic chunk, loaded at idle on screens ≥1024px only, paused off screen |
| Motion | Disabled under `prefers-reduced-motion` |

## 7. SEO

- Per-page `pageMeta()` sets the title, description, canonical, hreflang (`en-AE`, `ar-AE`), Open Graph and Twitter tags
- JSON-LD: Organization (site-wide), plus FAQPage, Article, JobPosting, SoftwareApplication, LocalBusiness and BreadcrumbList per page
- `sitemap.xml` and `robots.txt` generated from `src/app/sitemap.ts` and `src/app/robots.ts`
- Semantic HTML, one h1 per page, descriptive alt text
