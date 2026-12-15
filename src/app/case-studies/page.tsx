import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { cases } from "@/content/cases";
import { CaseLedger } from "./_components/CaseLedger";

export const metadata = pageMeta({
  title: "Case Studies: AI, Cloud and Security Results in the GCC",
  description: "Measured results from GulfNext Digital projects in the UAE, KSA and Qatar: AI routing, PDPL compliance, bilingual commerce and private AI.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "GulfNext Digital case studies",
          itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${site.url}${c.href}` })),
        }}
      />
      <CaseLedger />
    </>
  );
}
