import { HeroPhoto } from "@/components/HeroPhoto";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { L } from "@/lib/i18n";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui";
import { hasPublishedCases } from "@/content/cases";
import { CaseLedger } from "../../(site)/case-studies/_components/CaseLedger";

export const metadata = pageMeta({
  title: "دراسات الحالة",
  description: "تنشر جلف نكست ديجيتال دراسات الحالة بعد موافقة عملائها. اطلب منا المراجع.",
  path: "/case-studies",
  locale: "ar",
  enTitle: "Case Studies",
});

/** Arabic breadcrumbs (the shared helper prefixes an English "Home"). */
const arCrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/ar"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${p}` })),
});

export default function CaseStudiesPageAr() {
  return (
    <>
      <JsonLd data={arCrumbs([["دراسات الحالة", "/ar/case-studies"]])} />
      {hasPublishedCases ? <CaseLedger /> : (
        <section aria-labelledby="cases-title" className="relative isolate overflow-hidden on-photo flex min-h-[520px] flex-col justify-end lg:min-h-[600px]  lg:  pt-[140px] lg:pb-40 lg:pt-[170px]">
        <HeroPhoto src="/img/case-control-room.webp" position="50% 50%" />
        <div className="container-x w-full">
          <h1 id="cases-title" data-reveal className="h1 mt-10 max-w-[860px] text-fg">دراسات الحالة</h1>
          <p data-reveal className="mt-6 max-w-[640px] text-lg leading-7 text-muted">ننشر دراسات الحالة بعد موافقة عملائنا عليها. اطلب منا المراجع.</p>
          <div data-reveal className="mt-10"><Button href={L("/contact", "ar")}>تواصل معنا</Button></div>
          </div>
        </section>
      )}
    </>
  );
}
