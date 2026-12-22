import { HeroPhoto } from "@/components/HeroPhoto";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow } from "@/components/ui";

export const metadata = pageMeta({
  title: "الوظائف",
  description: "يسعدنا دائمًا التعرف على المهندسين المتميزين. أرسل سيرتك الذاتية إلى info@gulfnextdigital.com.",
  path: "/careers",
  locale: "ar",
  enTitle: "Careers",
});

/** Arabic breadcrumbs (the shared helper prefixes an English "Home"). */
const arCrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/ar"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${p}` })),
});

export default function CareersPageAr() {
  return (
    <>
      <JsonLd data={arCrumbs([["الوظائف", "/ar/careers"]])} />
      <section aria-labelledby="careers-title" className="relative isolate overflow-hidden on-photo flex min-h-[520px] flex-col justify-end lg:min-h-[600px]  lg: pb-[72px] pt-[140px] lg:pt-[170px]">
        <HeroPhoto src="/img/eng-team.webp" position="50% 40%" />
        <div className="container-x flex flex-col gap-6">
          <div data-reveal><Eyebrow>الوظائف</Eyebrow></div>
          <h1 id="careers-title" data-reveal className="h1 max-w-[860px] text-fg">ابنِ منصات الخليج القادمة.</h1>
          <p data-reveal className="max-w-[640px] text-lg leading-7 text-muted">
            يسعدنا دائمًا التعرف على المهندسين المتميزين. أرسل سيرتك الذاتية إلى{" "}
            <a href={`mailto:${site.email}`} dir="ltr" className="text-fg underline underline-offset-4">{site.email}</a>.
          </p>
          <div data-reveal><Button href={`mailto:${site.email}`}>أرسل سيرتك الذاتية</Button></div>
        </div>
      </section>
      <div className="container-x pb-24 pt-12 lg:pb-40"><Figure src="/img/pg-careers.webp" alt="مهندس سعودي وزميل له يبرمجان معًا في مكتب بالرياض" /></div>
    </>
  );
}
