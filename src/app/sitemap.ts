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
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    lastModified: now,
    changeFrequency: r.startsWith("/insights") ? "weekly" : "monthly",
    priority: r === "/" ? 1 : r.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
