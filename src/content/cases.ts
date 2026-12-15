export type CaseCountry = "UAE" | "KSA" | "Qatar";
export type CaseTag = "AI" | "Security";

export type CaseStudy = {
  slug: string;
  result: string;
  count?: { value: number; suffix: string };
  title: string;
  sector: string;
  country: CaseCountry;
  tags: CaseTag[];
  href: string;
};

const live = "/case-studies/ai-dispatch-routing-uae";

export const cases: CaseStudy[] = [
  { slug: "ai-dispatch-routing-uae", result: "38%", count: { value: 38, suffix: "%" }, title: "Faster dispatch with AI routing", sector: "Logistics", country: "UAE", tags: ["AI"], href: live },
  { slug: "pdpl-90-days-ksa-banking", result: "90d", count: { value: 90, suffix: "d" }, title: "PDPL compliance across 40 branches", sector: "Banking", country: "KSA", tags: ["Security"], href: live },
  { slug: "bilingual-commerce-qatar", result: "64%", count: { value: 64, suffix: "%" }, title: "More online sales on a bilingual store", sector: "Retail", country: "Qatar", tags: [], href: live },
  { slug: "joya-front-desk-uae", result: "70%", count: { value: 70, suffix: "%" }, title: "Front desk questions handled by Joya", sector: "Hospitality", country: "UAE", tags: ["AI"], href: live },
  { slug: "private-ai-government-ksa", result: "0", title: "Documents sent abroad with private AI", sector: "Government", country: "KSA", tags: ["AI", "Security"], href: live },
  { slug: "business-brain-cash-uae", result: "12d", count: { value: 12, suffix: "d" }, title: "Faster cash collection with Business Brain", sector: "Distribution", country: "UAE", tags: ["AI"], href: live },
];

export const caseFilters = ["All", "UAE", "KSA", "Qatar", "AI", "Security"] as const;
export type CaseFilter = (typeof caseFilters)[number];

export function matchesCase(c: CaseStudy, f: CaseFilter) {
  if (f === "All") return true;
  if (f === "AI" || f === "Security") return c.tags.includes(f);
  return c.country === f;
}
