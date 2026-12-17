import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site, socials } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { ApplyButton, ApplyCard } from "../../../(site)/careers/senior-ai-engineer-arabic-nlp/_components/ApplyCard";

export const metadata = pageMeta({
  title: "مهندس ذكاء اصطناعي أول، معالجة اللغة العربية، دبي",
  description: "انضم إلى جلف نكست ديجيتال في دبي مهندسًا أول للذكاء الاصطناعي في معالجة اللغة العربية. ابنِ النماذج التي تشغّل جويا وبيتو وساعد الذكاء الاصطناعي على فهم لهجات الخليج.",
  path: "/careers/senior-ai-engineer-arabic-nlp",
  locale: "ar",
  enTitle: "Senior AI Engineer, Arabic NLP, Dubai",
});

const sections = [
  { n: "01", title: "ما الذي ستفعله", items: ["ضبط نماذج الكلام واللغة على لهجات الخليج", "تقديم حلول ذكاء اصطناعي خاصة للبنوك والجهات الحكومية", "قياس الدقة وزمن الاستجابة في بيئة الإنتاج"] },
  { n: "02", title: "ما الذي تحتاجه", items: ["5 سنوات أو أكثر في معالجة اللغة الطبيعية أو الكلام", "إتقان اللغة العربية، ومعرفة اللهجة الخليجية ميزة إضافية", "خبرة في Python وPyTorch وتشغيل النماذج"] },
];
const steps = ["مكالمة تعريفية", "مهمة تقنية", "مقابلة مع الفريق", "العرض الوظيفي"];

const path = "/careers/senior-ai-engineer-arabic-nlp";

const jobLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "مهندس ذكاء اصطناعي أول، معالجة اللغة العربية",
  inLanguage: "ar",
  url: `${site.url}/ar${path}`,
  description: "<p>ابنِ النماذج التي تشغّل جويا وبيتو، واجعل الذكاء الاصطناعي يفهم العربية الخليجية كما يفهمها الناس.</p><ul><li>ضبط نماذج الكلام واللغة على لهجات الخليج</li><li>تقديم حلول ذكاء اصطناعي خاصة للبنوك والجهات الحكومية</li><li>قياس الدقة وزمن الاستجابة في بيئة الإنتاج</li></ul>",
  datePosted: "2026-12-17",
  employmentType: "FULL_TIME",
  hiringOrganization: { "@type": "Organization", name: site.name, url: site.url, sameAs: socials.map((s) => s.href), logo: `${site.url}/icon.svg` },
  jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "دبي", addressCountry: "AE" } },
};

/** Arabic breadcrumbs (the shared helper prefixes an English "Home"). */
const arCrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/ar"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${p}` })),
});

export default function JobPageAr() {
  return (
    <section aria-labelledby="job-title" className="pb-24 pt-[140px] lg:pb-40 lg:pt-[170px]">
      <JsonLd data={jobLd} />
      <JsonLd data={arCrumbs([["الوظائف", "/ar/careers"], ["مهندس ذكاء اصطناعي أول، معالجة اللغة العربية", `/ar${path}`]])} />
      <div className="container-x flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-1 flex-col gap-10">
          <div className="flex flex-col gap-5">
            <nav aria-label="مسار التنقل" data-reveal>
              <ol className="flex items-center gap-2.5">
                <li><Link href="/ar/careers" className="text-sm text-muted transition-colors hover:text-accent">الوظائف</Link></li>
                <li aria-hidden className="text-subtle">/</li>
                <li aria-current="page" className="font-mono text-[11px] tracking-[0.14em] text-accent">الذكاء الاصطناعي والبيانات</li>
              </ol>
            </nav>
            <h1 id="job-title" data-reveal className="h2 text-fg">مهندس ذكاء اصطناعي أول، معالجة اللغة العربية</h1>
            <p data-reveal className="text-[19px] leading-[31px] text-body">ابنِ النماذج التي تشغّل جويا وبيتو، واجعل الذكاء الاصطناعي يفهم العربية الخليجية كما يفهمها الناس.</p>
            <div data-reveal><ApplyButton locale="ar" /></div>
          </div>
          {sections.map((s) => (
            <div key={s.n} data-reveal className="flex flex-col gap-4 border-t border-line pt-8">
              <h2 className="font-display text-2xl font-medium leading-[30px] text-fg"><span className="me-1 font-mono text-sm font-normal text-accent">{s.n}</span> {s.title}</h2>
              <ul className="flex flex-col gap-4">
                {s.items.map((it) => (
                  <li key={it} className="text-[17px] leading-7 text-body"><span aria-hidden className="text-accent">‹ </span>{it}</li>
                ))}
              </ul>
            </div>
          ))}
          <div data-reveal className="flex flex-col gap-4 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-medium leading-[30px] text-fg"><span className="me-1 font-mono text-sm font-normal text-accent">03</span> مراحل التوظيف</h2>
            <ol className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s} className={i === 3 ? "rounded-sm bg-primary p-3.5 text-sm font-semibold leading-[18px] text-on-primary" : "rounded-sm border border-line-strong p-3.5 text-sm leading-[18px] text-fg transition-colors hover:border-primary"}>
                  {i + 1} · {s}
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[17px] leading-7 text-body">هل أنت مستعد للتقديم؟ أرسل سيرتك الذاتية مع نبذة قصيرة عبر البريد الإلكتروني.</p>
            <ApplyButton locale="ar" />
          </div>
        </div>
        <ApplyCard locale="ar" />
      </div>
    </section>
  );
}
