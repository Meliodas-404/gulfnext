# GulfNext Digital website: build conventions

Source of truth for design: Paper file `01M9W3PAHXNA722769034NN6S2`, page `Pa2` ("01 · Website (all screens)").
Copy every page 1:1 (layout, copy, order, spacing, colours) from its artboard, then make it responsive.

## Stack
Next.js 15 App Router + TypeScript, Tailwind v4, `motion` (Framer Motion, import from `motion/react`), GSAP + ScrollTrigger, Lenis, three.js, `lucide-react` icons.

## Shared pieces (do NOT edit; ask the lead if something is missing)
- `src/app/layout.tsx` renders Nav, Footer, Preloader, CookieBanner, SmoothScroll. Pages render only their own sections. Do not add nav/footer to pages.
- `src/components/ui.tsx`: `Button` (variants primary | secondary | light | ghost | link, icon up | right | none, magnetic hover), `TextLink`, `Eyebrow`, `SectionHead`, `Chip`.
- `src/components/brand.tsx`: `Chevron`, `Logo`, `Rosette` (Arabic pattern, decorative, use at ~8% opacity absolutely positioned where the design has it).
- `src/components/motion/Words.tsx`: `Words` for scroll lit sentences (manifesto).
- `src/components/three/LazyChevron.tsx`: 3D glass chevron (only where the design has a big chevron visual).
- `src/lib/seo.ts`: `pageMeta({ title, description, path })`. `src/components/JsonLd.tsx`.

## Scroll / motion attributes (handled globally by SmoothScroll)
- `data-reveal` on blocks that should fade up when entering view (headings, cards, rows). Add to each card in a grid for stagger.
- `data-count="38" data-suffix="%"` on stat numbers (render the final value as text too, for SEO/no JS).
- `data-parallax="0.15"` on hero background images (wrap in an overflow hidden parent).
- Hover micro interactions: cards `transition-colors hover:border-primary`, image zoom `group-hover:scale-105 transition-transform duration-700`, rows `hover:bg-surface`.

## Design system v2 (Dec 17 brief) — tokens live in src/app/globals.css

Brand palette (the only hues allowed):

| Token | Hex | Use |
|---|---|---|
| navy-900 | #0B1F3A | Header, hero, footer backgrounds; headings on light. Page ground in dark mode |
| navy-700 | #163559 | Cards on dark, hover. Cards and alternate sections in dark mode |
| teal-600 | #0B7A75 | Primary buttons, links, active nav, icons (light) |
| teal-400 | #2FB7AE | Accents on dark only (links and icons in dark mode) |
| gold-500 | #C8963E | One highlight per section: stat numbers (dark), underline accents |
| sand-50 | #FAF7F0 | Page background (light) |
| sand-100 | #F1EBDD | Alternate sections, table stripes |
| ink-900 | #111827 | Body text on light |
| slate-600 | #526070 | Secondary text, captions |
| line | #E2DBCB | Borders and dividers |

Semantic classes: `bg-bg`, `bg-surface`, `bg-sand-100`, `bg-navy-900`, `bg-navy-700`, `text-fg`, `text-body`, `text-muted`,
`text-accent`, `text-highlight` (teal 600 on light, gold on dark), `border-line`. Never hardcode other hex values.

Themes: light is the default; dark (`data-theme="dark"`) uses pure neutral dark grounds (#0A0A0A page, #141414 cards,
#050505 deep sections) with sand text, teal 400 accents and gold highlights. Toggle lives in the nav; choice saved in localStorage `gn-theme`.

Rules: alternate sand and navy sections; at most two accent colours per section; one primary button style (teal;
gold outline or white on dark); secondary is outlined; no gradients on buttons; WCAG AA contrast (no teal 400 or gold
text on light); status colours only in forms; 2px radius; Inter for English, IBM Plex Sans Arabic for Arabic, same scale.

Visual language: practices use the glass icon set (svc-*.webp, practice-*.webp, svc-teams-glass.webp) everywhere.
Tech stacks use real brand marks (`TechIcon`). Supporting photography for page breaks; no decorative filler.

## Responsive rules
- Mobile first. Multi column rows: stack on mobile, 2 cols at `md`, design layout at `lg`/`xl`. Never horizontal scroll (tables: wrap in `overflow-x-auto` with min width, or convert to stacked rows on mobile).
- Big type uses the fluid `.h1/.h2`. Hero heights: `min-h-[100svh]` style only where the design is a full screen hero.
- Tap targets ≥ 44px. Test 360, 768, 1024, 1440, 1920 widths mentally.

## Accessibility (WCAG 2.2 AA) and SEO
- Every `next/image` has meaningful `alt` (decorative: `alt=""`), `sizes`, and `priority` only for the hero image.
- Use semantic elements: `section` with `aria-labelledby`, `nav`, `ul/li` for lists, `table` for real tables, `<form>` with `<label>`.
- Each page exports `metadata = pageMeta({...})` with a unique title (≤ 60 chars) and description (≤ 155 chars) containing the main keyword. Add `JsonLd` where useful (FAQPage, Article, JobPosting, BreadcrumbList, Product/SoftwareApplication).
- Images live in `public/img/*.webp` (see that folder). Logos: `logo-joya.webp`, `logo-bb.webp`, `logo-beto.webp`, `bb-orb-256.webp`.

## Copy rules
- Use the exact copy from Paper. Never use hyphens or dashes in visible copy. Keep text short.

## Process
- Get structure/copy with Paper tools (`get_tree_summary`, `get_jsx`/`export_jsx` on sections, `get_screenshot` to compare). Don't export whole artboards at once if large; go section by section.
- Put page specific components in the route folder (e.g. `src/app/services/_components/*`). Server components by default, `"use client"` only for interactive parts.
- Verify with `npx tsc --noEmit` and `npx eslint <your files>`. Do NOT run `next build` or `next dev` (another agent may be running it).
