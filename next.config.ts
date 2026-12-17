import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 60 * 60 * 24 * 365, deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2560] },
  async redirects() {
    return [
      { source: "/platforms", destination: "/platforms/joya", permanent: false },
      // Old site URLs (brief, section 6)
      { source: "/technology", destination: "/services#technology", statusCode: 301 },
      { source: "/why-us", destination: "/about#why-gulfnext", statusCode: 301 },
      { source: "/engagements", destination: "/services#engagements", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Hashed build output and versioned images never change: cache for a year.
      { source: "/img/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Icons and the fallback share image: a day in browsers, a week at the edge, revalidate in the background.
      { source: "/:file(icon.svg|apple-icon.png|og.jpg)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }] },
      // Crawler files: an hour, refreshed in the background.
      { source: "/:file(robots.txt|sitemap.xml|llms.txt)", headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
