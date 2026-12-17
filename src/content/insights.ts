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
  image: "/img/insights-book.webp",
};

export const insights: Insight[] = [
  { slug: "uae-pdpl-vs-ksa-pdpl", date: "8 December 2026", category: "Compliance", title: "UAE PDPL vs KSA PDPL: the checklist", minutes: 9 },
  { slug: "in-region-cloud-regulated-data", date: "1 December 2026", category: "Cloud", title: "Choosing in region cloud for regulated data", minutes: 11 },
  { slug: "digital-humans-front-desk", date: "24 November 2026", category: "AI", title: "Digital humans at the front desk: 6 months of data", minutes: 7 },
  { slug: "nca-ecc-controls", date: "17 November 2026", category: "Security", title: "NCA ECC controls, explained for IT managers", minutes: 12 },
  { slug: "zatca-e-invoicing-phase-2", date: "10 November 2026", category: "Software", title: "ZATCA e invoicing phase 2, explained", minutes: 10 },
];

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
