export type InsightCategory = "AI" | "Compliance" | "Cloud" | "Security" | "Software";

export type Insight = {
  slug: string;
  date: string;
  category: InsightCategory;
  title: string;
  minutes: number;
  /** Only set when the article has its own page. */
  href?: string;
};

export const featuredInsight = {
  slug: "arabic-ai-2027",
  href: "/insights/arabic-ai-2027",
  category: "AI" as InsightCategory,
  title: "Arabic AI in 2027: what GCC enterprises should deploy now.",
  excerpt: "Dialects, data residency and the real cost of private models, a practical guide for CIOs in the UAE and KSA.",
  author: "GulfNext Digital editorial team",
  date: "12 December 2026",
  isoDate: "2026-12-12",
  minutes: 14,
  image: "/img/insights-book-gn.webp",
};

/** Only fully written articles with their own page. The featured guide is listed separately. */
export const insights: Insight[] = [];

export const insightFilters = [
  { id: "All", label: "All" },
  { id: "AI", label: "AI" },
  { id: "Compliance", label: "Compliance" },
  { id: "Cloud", label: "Cloud" },
  { id: "Security", label: "Security" },
  { id: "Arabic", label: "بالعربية" },
] as const;
export type InsightFilter = (typeof insightFilters)[number]["id"];

export function matchesInsight(i: Insight, f: InsightFilter) {
  if (f === "All") return true;
  return i.category === f;
}
