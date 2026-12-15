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

## Tokens (Tailwind classes) — never hardcode hex for text/bg except brand gradients
- Backgrounds: `bg-bg`, `bg-surface`, `bg-surface-2`, `bg-navy`, fills `bg-primary`, `bg-primary-strong`.
- Text: `text-fg` (headings), `text-body` (paragraphs), `text-muted`, `text-subtle` (small labels), `text-accent` for any blue TEXT (links, numbers, eyebrows). Use `text-primary` ONLY for decorative non text. On `bg-primary` use `text-ink`.
- Lines: `border-line`, `border-line-strong`. Radius: `rounded-sm` (2px) everywhere.
- Fonts: `font-display` (Montserrat headings), `font-sans` (Inter), `font-mono` (labels), `font-arabic` (+ `lang="ar" dir="rtl"` on Arabic text).
- Type: hero `<h1 className="h1">`, section `<h2 className="h2">`, eyebrow via `<Eyebrow>`, lead text `lead`. Exactly one h1 per page, h2 per section, h3 for cards.
- Layout: wrap content in `container-x` (max 1440, 20/40/76px gutters). Section spacing `section-y` (96px mobile, 160px desktop).
- Both themes must work: dark is default, `[data-theme=light]` swaps tokens automatically if you use the classes above. Photos with dark overlays may keep a dark overlay in both themes; text on top of photos must then be `text-white`/`text-white/80`.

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
