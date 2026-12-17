import type { MetadataRoute } from "next";
import { site, sectors } from "@/lib/site";

export const routes = [
  "/", "/services", "/industries", ...sectors.map((x) => `/industries/${x.id}`), "/about", "/about/leadership", "/contact", "/partners",
  "/platforms/joya", "/platforms/business-brain", "/platforms/beto",
  "/case-studies", "/case-studies/ai-dispatch-routing-uae",
  "/insights", "/insights/arabic-ai-2027",
  "/careers", "/careers/senior-ai-engineer-arabic-nlp", "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const ar = (r: string) => (r === "/" ? "/ar" : `/ar${r}`);
  return routes.flatMap((r) => [r, ar(r)].map((u) => ({
    url: `${site.url}${u}`,
    lastModified: now,
    changeFrequency: (r.startsWith("/insights") ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: r === "/" ? 1 : r.split("/").length > 2 ? 0.6 : 0.8,
    alternates: { languages: { "en-AE": `${site.url}${r}`, "ar-AE": `${site.url}${ar(r)}` } },
  })));
}
