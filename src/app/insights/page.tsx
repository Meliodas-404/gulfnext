import { pageMeta } from "@/lib/seo";
import { InsightsIndex } from "./_components/InsightsIndex";

export const metadata = pageMeta({
  title: "Insights: AI, PDPL, Cloud and Security Guides for the GCC",
  description: "Practical guides on Arabic AI, UAE and KSA PDPL, in region cloud, NCA ECC and ZATCA e invoicing for GCC enterprise leaders.",
  path: "/insights",
});

export default function InsightsPage() {
  return <InsightsIndex />;
}
