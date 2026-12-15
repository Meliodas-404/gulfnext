import type { Metadata } from "next";
import { site } from "./site";

/** Consistent per page metadata: title, description, canonical, hreflang, Open Graph, Twitter. */
export function pageMeta({ title, description, path, image = "/og.jpg" }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, languages: { "en-AE": path, "ar-AE": `/ar${path === "/" ? "" : path}`, "x-default": path } },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_AE", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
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
