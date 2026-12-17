import { Clock, Globe, Heart, BookOpen } from "lucide-react";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui";
import { jobs } from "@/content/jobs";
import { RolesList } from "../../(site)/careers/_components/RolesList";

export const metadata = pageMeta({
  title: "الوظائف: وظائف الذكاء الاصطناعي في دبي والرياض",
  description: "انضم إلى جلف نكست ديجيتال: وظائف في الهندسة والذكاء الاصطناعي والمبيعات والأمن في دبي والرياض، مع رواتب معفاة من الضرائب ودعم للانتقال وميزانية للتعلم.",
  path: "/careers",
  locale: "ar",
  enTitle: "Careers: AI Jobs in Dubai and Riyadh",
});

const cities = new Set(jobs.map((j) => j.city)).size;

const perks = [
  { label: "رواتب معفاة من الضرائب", Icon: Clock },
  { label: "التأشيرة ودعم الانتقال", Icon: Globe },
  { label: "تأمين صحي للعائلة", Icon: Heart },
  { label: "ميزانية للتعلم", Icon: BookOpen },
];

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
      <section aria-labelledby="careers-title" className="border-b border-line bg-[radial-gradient(ellipse_50%_70%_at_15%_20%,var(--navy)_0%,var(--bg)_70%)] pb-[72px] pt-[140px] lg:pt-[170px]">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <div data-reveal><Eyebrow>الوظائف</Eyebrow></div>
            <h1 id="careers-title" data-reveal className="h1 max-w-[860px] text-fg">ابنِ منصات الخليج القادمة.</h1>
          </div>
          <dl data-reveal className="flex gap-10">
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-4 text-muted">وظيفة شاغرة</dt>
              <dd className="font-display text-[40px] font-bold leading-[48px] text-accent" data-count={jobs.length}>{jobs.length}</dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-4 text-muted">مدن</dt>
              <dd className="font-display text-[40px] font-bold leading-[48px] text-fg" data-count={cities}>{cities}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="container-x py-12"><Figure src="/img/pg-careers.webp" alt="مهندس سعودي وزميل له يبرمجان معًا في مكتب بالرياض" /></div>

      <section aria-label="المزايا" className="border-b border-line">
        <ul className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ label, Icon }, i) => (
            <li key={label} data-reveal className={`flex items-center gap-3.5 border-line py-6 sm:px-6 lg:py-8 ${i < 3 ? "border-b sm:border-b-0 lg:border-e" : ""} ${i % 2 === 0 ? "sm:border-e" : ""} ${i < 2 ? "sm:border-b lg:border-b-0" : ""} lg:first:ps-0 lg:last:pe-0`}>
              <Icon aria-hidden strokeWidth={1.6} className="size-6 shrink-0 text-primary" />
              <span className="text-[15px] leading-[18px] text-fg">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="roles-title" className="pb-24 pt-16 lg:pb-40 lg:pt-24">
        <h2 id="roles-title" className="sr-only">الوظائف الشاغرة</h2>
        <RolesList />
      </section>
    </>
  );
}
