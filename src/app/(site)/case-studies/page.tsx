import { crumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui";
import { hasPublishedCases } from "@/content/cases";
import { CaseLedger } from "./_components/CaseLedger";

export const metadata = pageMeta({
  title: "Case Studies",
  description: "GulfNext Digital publishes case studies once clients approve them. Ask us for references.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={crumbs([["Case studies", "/case-studies"]])} />
      {hasPublishedCases ? <CaseLedger /> : (
        <section aria-labelledby="cases-title" className="container-x pb-24 pt-[140px] lg:pb-40 lg:pt-[170px]">
          <span data-reveal className="eyebrow block">[ Case studies ]</span>
          <h1 id="cases-title" data-reveal className="h1 mt-10 max-w-[860px] text-fg">Case studies</h1>
          <p data-reveal className="mt-6 max-w-[640px] text-lg leading-7 text-muted">We publish case studies once our clients approve them. Ask us for references.</p>
          <div data-reveal className="mt-10"><Button href="/contact">Contact us</Button></div>
        </section>
      )}
    </>
  );
}
