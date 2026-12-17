import { crumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InsightsIndex } from "./_components/InsightsIndex";

export const metadata = pageMeta({
  title: "Insights: AI, PDPL and Cloud Guides, GCC",
  description: "Practical guides from GulfNext Digital on Arabic AI, UAE and KSA PDPL, in region cloud, NCA ECC and ZATCA e invoicing for GCC enterprise leaders.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={crumbs([["Insights", "/insights"]])} />
      <InsightsIndex />
    </>
  );
}
