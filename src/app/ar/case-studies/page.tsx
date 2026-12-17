import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { cases } from "@/content/cases";
import { caseAr } from "@/content/cases.ar";
import { CaseLedger } from "../../(site)/case-studies/_components/CaseLedger";

export const metadata = pageMeta({
  title: "دراسات الحالة: نتائج الذكاء الاصطناعي في الخليج",
  description: "نتائج قابلة للقياس من مشاريع جلف نكست ديجيتال في الإمارات والسعودية وقطر، تشمل التوجيه بالذكاء الاصطناعي والامتثال لحماية البيانات والتجارة ثنائية اللغة والذكاء الاصطناعي الخاص.",
  path: "/case-studies",
  locale: "ar",
  enTitle: "Case Studies: AI Results in the GCC",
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "دراسات الحالة من جلف نكست ديجيتال",
          inLanguage: "ar",
          itemListElement: cases.filter((c) => c.href).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: caseAr(c).title, url: `${site.url}/ar${c.href}` })),
        }}
      />
      <JsonLd data={arCrumbs([["دراسات الحالة", "/ar/case-studies"]])} />
      <CaseLedger />
    </>
  );
}
