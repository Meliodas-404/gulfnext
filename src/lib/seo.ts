import type { Metadata } from "next";
import { site } from "./site";

/** Consistent per page metadata: title, description, canonical, hreflang, Open Graph, Twitter. */
const eyebrows: [string, string][] = [
  ["/services", "Services"], ["/industries", "Industries"], ["/about", "Company"], ["/contact", "Contact"],
  ["/platforms/joya", "Platform · Joya"], ["/platforms/business-brain", "Platform · Business Brain"], ["/platforms/beto", "Platform · Beto"],
  ["/case-studies/", "Case study"], ["/case-studies", "Case studies"], ["/insights/", "Insight"], ["/insights", "Insights"],
  ["/careers/", "Open role"], ["/careers", "Careers"], ["/partners", "Partner programme"], ["/legal", "Legal"],
];
const eyebrowFor = (path: string) => eyebrows.find(([p]) => path.startsWith(p))?.[1];

/** URL of the branded share banner for a page. */
export const ogImage = (title: string, eyebrow?: string) =>
  `/og?t=${encodeURIComponent(title)}${eyebrow ? `&e=${encodeURIComponent(eyebrow)}` : ""}`;

export function pageMeta({ title, description, path, image, eyebrow }: { title: string; description: string; path: string; image?: string; eyebrow?: string }): Metadata {
  image ??= path === "/" ? "/og" : ogImage(title.replace(/ \| .*$/, ""), eyebrow ?? eyebrowFor(path));
  // Only the homepage has an Arabic counterpart today (/ar).
  const languages = path === "/" ? { "en-AE": "/", "ar-AE": "/ar", "x-default": "/" } : undefined;
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_AE", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: ["en-AE", "ar-AE"],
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
  alternateName: "GulfNext",
  description: "GulfNext Digital is a GCC technology company in Dubai and Riyadh that designs, builds and runs AI, software, cloud and cybersecurity for enterprises, in Arabic and English. It also makes the Joya, Business Brain and Beto AI platforms.",
  slogan: "Engineering what's next",
  knowsAbout: ["Artificial intelligence", "Arabic NLP", "Digital humans", "Software development", "Cloud migration", "Data residency in the UAE and Saudi Arabia", "Cybersecurity", "UAE PDPL", "Saudi PDPL", "NCA ECC"],
  knowsLanguage: ["en", "ar"],
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  areaServed: ["AE", "SA", "QA", "KW", "OM", "BH"],
  address: [
    { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
  ],
  contactPoint: [{ "@type": "ContactPoint", telephone: site.phoneUae, contactType: "sales", availableLanguage: ["English", "Arabic"] }],
};
