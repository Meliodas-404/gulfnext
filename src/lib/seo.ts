import type { Metadata } from "next";
import { site, socials } from "./site";

/** Consistent per page metadata: title, description, canonical, hreflang, Open Graph, Twitter. */
const eyebrows: [string, string][] = [
  ["/about/leadership", "Leadership"], ["/services", "Services"], ["/industries", "Industries"], ["/about", "Company"], ["/contact", "Contact"],
  ["/platforms/joya", "Platform · Joya"], ["/platforms/business-brain", "Platform · Business Brain"], ["/platforms/beto", "Platform · Beto"],
  ["/case-studies/", "Case study"], ["/case-studies", "Case studies"], ["/insights/", "Insight"], ["/insights", "Insights"],
  ["/careers/", "Open role"], ["/careers", "Careers"], ["/partners", "Partner programme"], ["/legal", "Legal"], ["/about/leadership", "Leadership"],
];
const eyebrowFor = (path: string) => eyebrows.find(([p]) => path.startsWith(p))?.[1];

/** URL of the branded share banner for a page. */
export const ogImage = (title: string, eyebrow?: string) =>
  `/og?t=${encodeURIComponent(title)}${eyebrow ? `&e=${encodeURIComponent(eyebrow)}` : ""}`;

/**
 * The staging address (*.vercel.app) must not be indexed (brief, section 7). Indexing switches on
 * automatically once NEXT_PUBLIC_SITE_URL points at the real domain (gulfnextdigital.com).
 */
export const indexable = !/vercel\.app$/.test(new URL(site.url).hostname);

/** The Arabic site is not built out yet, so no hreflang pairs are published (brief, section 6). */
export const ARABIC_LIVE = false;

/**
 * Per page metadata. Every title gets the " | GulfNext Digital" suffix, home page included
 * (target 50 to 60 characters in total); descriptions should be 140 to 160 characters.
 */
export function pageMeta({ title, description, path, image, eyebrow }: { title: string; description: string; path: string; image?: string; eyebrow?: string }): Metadata {
  const full = `${title.replace(/ \| .*$/, "")} | ${site.name}`;
  image ??= path === "/" ? "/og" : ogImage(title.replace(/ \| .*$/, ""), eyebrow ?? eyebrowFor(path));
  const languages = ARABIC_LIVE && path === "/" ? { "en-AE": "/", "ar-AE": "/ar", "x-default": "/" } : undefined;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path, languages },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_AE", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
  };
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: ["en-AE"],
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

/** Breadcrumbs for a page, e.g. crumbs([["Services", "/services"]]). */
export const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: `${site.url}${path === "/" ? "" : path}`,
  })),
});

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${site.url}/#org`,
  name: site.name,
  legalName: site.legalName,
  alternateName: "GulfNext",
  url: site.url,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/og`,
  description: "GulfNext Digital is a GCC technology company that designs, builds and runs AI, software, cloud and cybersecurity for enterprises, Arabic first, with data hosted in the UAE or KSA. It also makes the Joya, Business Brain and Beto AI platforms.",
  slogan: site.tagline,
  email: site.email,
  telephone: "+1-646-255-3729",
  sameAs: socials.map((s) => s.href),
  areaServed: ["AE", "SA"],
  knowsLanguage: ["en", "ar"],
  knowsAbout: ["Artificial intelligence", "Arabic NLP", "Digital humans", "Software development", "Cloud migration", "Data residency in the UAE and Saudi Arabia", "Cybersecurity", "UAE PDPL", "Saudi PDPL", "Dedicated remote teams"],
  address: site.offices.map((o) => ({ "@type": "PostalAddress", streetAddress: o.line.split(",")[0], addressLocality: o.city, addressCountry: o.countryCode })),
  contactPoint: [{ "@type": "ContactPoint", telephone: "+1-646-255-3729", email: site.email, contactType: "sales", availableLanguage: ["English", "Arabic"] }],
};
