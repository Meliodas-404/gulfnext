import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { InsightsIndex } from "../../(site)/insights/_components/InsightsIndex";

export const metadata = pageMeta({
  title: "رؤى: أدلة الذكاء الاصطناعي وحماية البيانات والسحابة في الخليج",
  description: "أدلة عملية من جلف نكست ديجيتال حول الذكاء الاصطناعي العربي وقوانين حماية البيانات في الإمارات والسعودية والسحابة داخل المنطقة والفوترة الإلكترونية لقادة المؤسسات.",
  path: "/insights",
  locale: "ar",
  enTitle: "Insights: AI, PDPL and Cloud Guides, GCC",
});

/** Arabic breadcrumbs (the shared helper prefixes an English "Home"). */
const arCrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/ar"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${p}` })),
});

export default function InsightsPageAr() {
  return (
    <>
      <JsonLd data={arCrumbs([["رؤى", "/ar/insights"]])} />
      <InsightsIndex />
    </>
  );
}
