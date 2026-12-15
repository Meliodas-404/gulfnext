import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// AI answer engines are welcome (GEO / AEO): they can read and cite every public page.
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/thank-you", "/og"] },
      { userAgent: aiBots, allow: "/", disallow: ["/thank-you"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
