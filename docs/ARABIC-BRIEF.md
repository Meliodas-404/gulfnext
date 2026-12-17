# Arabic site build brief (for agents)

Goal: a full, professional Arabic (RTL) version of every page, at /ar + the English path.
English pages live in src/app/(site)/...; Arabic pages go in src/app/ar/... (same sub path).
Example: src/app/(site)/services/page.tsx -> src/app/ar/services/page.tsx (served at /ar/services).

Already done (read, do NOT edit): src/app/ar/layout.tsx (wraps in <div lang="ar" dir="rtl" className="font-arabic"> with the bilingual Nav and Footer),
src/lib/i18n.ts (L(href, "ar") prefixes internal links with /ar; ui dictionary; tr(); arNames/arDesc for practices, sectors, platforms, company links),
src/lib/seo.ts pageMeta(...), src/components/* (Button, Eyebrow, SectionHead, TextLink, Socials (pass locale="ar"), FormGuard and CookieBanner auto localise,
LeaderCard/Portrait (pass locale="ar"), FaqList, Figure, JsonLd, TechIcon), src/content/leaders.ts (has ar names/titles), globals.css RTL typography.

Rules
1. Translate ALL visible copy to Modern Standard Arabic in a professional Gulf business tone. Natural, concise, not literal. Keep brand names:
   GulfNext Digital -> جلف نكست ديجيتال (in body copy); platforms: جويا (Joya), بزنس برين (Business Brain), بيتو (Beto); QSor stays Latin.
   Use Western digits (0-9). Keep emails, phone numbers and URLs as is, wrapped in <span dir="ltr"> when inside Arabic text.
   No hyphens or dashes in visible copy. Do not invent new facts, numbers, clients, people or claims: translate what the English page says.
2. Metadata: export metadata = pageMeta({ title: "<Arabic title>", description: "<Arabic description, roughly 120 to 160 characters>", path: "<the ENGLISH path, e.g. /services>", locale: "ar", enTitle: "<the English page title>" }).
   For dynamic routes use generateMetadata the same way. JSON-LD: translate names/descriptions, add "inLanguage": "ar", and use URLs with /ar.
3. Links: every internal href must point to the Arabic page: use L("/services", "ar") from @/lib/i18n or write "/ar/services". Hash links stay (e.g. L("/services#ai","ar")). Legal: /ar/legal#privacy.
4. RTL layout: the wrapper already sets dir="rtl". Use logical Tailwind classes in new markup: ms-/me-/ps-/pe-, start-/end-, text-start/text-end, border-s/border-e, rounded-s/e.
   Do not use pl-/pr-/ml-/mr-/left-/right-/text-left/text-right/border-l/border-r for direction-dependent spacing. Directional arrow icons (ArrowRight, ChevronRight, "→")
   must point left in Arabic: add className "rtl:-scale-x-100" to lucide arrows and use "←" in text. Keep layout, visuals, images, animations and data-reveal attributes identical to the English page.
5. Reuse, don't fork, where possible:
   - Server components with only static text: write the Arabic page with the same structure and Arabic strings.
   - Client components that hold text (forms, tabs, interactive widgets) that live inside YOUR routes' (site) folders: make them bilingual by reading the locale with
     `const locale = localeFromPath(usePathname() || "/")` (from @/lib/i18n) and choosing en/ar strings, then import the same component from both the English and Arabic pages.
     Form success redirects must go to L("/thank-you", locale). Keep English output byte for byte the same.
   - Data files used by your pages (e.g. src/content/cases.ts): add Arabic fields or a sibling file (e.g. src/content/cases.ar.ts) without changing English output.
6. Only edit files listed as yours. Do not edit shared components, layouts, globals.css, site.ts, i18n.ts, seo.ts, Nav, Footer, or other agents' routes.
7. When done: `npx tsc --noEmit` and `npx eslint <your paths>` must be clean for your files (ignore stale .next errors and other agents' in-progress files). Do not build, start servers or commit.
   Report: files created/changed, and anything you could not translate or decided.
