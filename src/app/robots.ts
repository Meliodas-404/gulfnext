import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { indexable } from "@/lib/seo";

// Search, link preview and AI answer engine bots are all welcome on the live domain.
const bots = ["Googlebot", "Bingbot", "LinkedInBot", "facebookexternalhit", "Twitterbot", "WhatsApp", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  // Staging (*.vercel.app) stays out of search results. Link preview bots still reach pages via meta robots "noindex, follow".
  if (!indexable) return { rules: [{ userAgent: "*", disallow: "/" }, { userAgent: ["LinkedInBot", "facebookexternalhit", "Twitterbot", "WhatsApp", "Slackbot"], allow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/thank-you", "/og", "/api/"] },
      { userAgent: bots, allow: "/", disallow: ["/thank-you", "/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
