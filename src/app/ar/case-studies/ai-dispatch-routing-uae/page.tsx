import Image from "next/image";
import Link from "next/link";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Toc } from "../../../(site)/case-studies/_components/Toc";
import { BeforeAfter } from "../../../(site)/case-studies/_components/BeforeAfter";

export const metadata = pageMeta({
  title: "دراسة حالة: التوجيه الذكي للتوزيع في دبي",
  description: "كيف بنت جلف نكست ديجيتال محرك توجيه بالذكاء الاصطناعي لأسطول لوجستي في جبل علي: وقت تخطيط أقل بنسبة 38% وتكلفة وقود أقل بنسبة 21% خلال 12 أسبوعًا.",
  path: "/case-studies/ai-dispatch-routing-uae",
  locale: "ar",
  enTitle: "AI Dispatch Routing Case Study, Dubai",
});

const facts = [
  ["العميل", "مؤسسة لوجستية في الإمارات"],
  ["الموقع", "جبل علي، دبي"],
  ["الخدمات", "الذكاء الاصطناعي · السحابة · البرمجيات"],
  ["المدة", "12 أسبوعًا"],
];

const results = [
  { value: 38, suffix: "%", text: "38%", label: "وقت تخطيط أقل", hl: true },
  { value: 21, suffix: "%", text: "21%", label: "تكلفة وقود أقل" },
  { value: 97, suffix: "%", text: "97%", label: "تسليم في الموعد" },
  { value: 12, suffix: " أسبوعًا", text: "12 أسبوعًا", label: "من الانطلاق إلى التشغيل" },
];

const phases = [
  { when: "الأسابيع 1 إلى 3", title: "أساس البيانات", body: "توحيد نظام إدارة النقل وبيانات تحديد المواقع والطلبات على سحابة داخل المنطقة." },
  { when: "الأسابيع 4 إلى 8", title: "محرك التوجيه بالذكاء الاصطناعي", body: "نماذج دُرّبت على بيانات عامين من حركة المرور ومواعيد التسليم في الإمارات." },
  { when: "الأسابيع 9 إلى 12", title: "تطبيق السائقين والإطلاق", body: "تطبيق للسائقين بالعربية والإنجليزية والأردية مع إعادة توجيه مباشرة." },
];

const summary = [
  ["خط الأساس", "أكثر من 600 مسار يومي تُخطط في جداول البيانات، و8.0 ساعات تخطيط يوميًا"],
  ["الإطار الزمني", "12 أسبوعًا من الانطلاق إلى التشغيل"],
  ["النتيجة", "5.0 ساعات تخطيط يوميًا: وقت تخطيط أقل بنسبة 38%، وتكلفة وقود أقل بنسبة 21%، وتسليم في الموعد بنسبة 97%"],
];

const toc = [
  { id: "challenge", label: "التحدي" },
  { id: "approach", label: "نهجنا" },
  { id: "before-after", label: "قبل وبعد" },
  { id: "whats-next", label: "الخطوة التالية" },
];

const path = "/case-studies/ai-dispatch-routing-uae";

/** Arabic breadcrumbs (the shared helper prefixes an English "Home"). */
const arCrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/ar"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${p}` })),
});

export default function CaseStudyPageAr() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "توزيع أسرع بنسبة 38% بفضل التوجيه بالذكاء الاصطناعي",
          description: metadata.description,
          inLanguage: "ar",
          image: [`${site.url}/img/case-control-room.webp`],
          about: "التوجيه بالذكاء الاصطناعي لمؤسسة لوجستية في الإمارات",
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
          mainEntityOfPage: `${site.url}/ar${path}`,
        }}
      />
      <JsonLd data={arCrumbs([["دراسات الحالة", "/ar/case-studies"], ["التوجيه بالذكاء الاصطناعي، الإمارات", `/ar${path}`]])} />

      {/* Hero */}
      <section aria-labelledby="case-title" className="container-x flex flex-col gap-10 pt-[140px] lg:gap-12 lg:pt-[170px]">
        <nav aria-label="مسار التنقل" data-reveal>
          <ol className="flex items-center gap-2.5 text-sm">
            <li><Link href="/ar/case-studies" className="text-muted transition-colors hover:text-accent">دراسات الحالة</Link></li>
            <li aria-hidden className="text-base text-subtle">/</li>
            <li aria-current="page" className="text-fg">الخدمات اللوجستية · الإمارات</li>
          </ol>
        </nav>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20">
          <h1 id="case-title" data-reveal className="h1 flex-1 text-fg">توزيع أسرع بنسبة 38% بفضل التوجيه بالذكاء الاصطناعي.</h1>
          <dl data-reveal className="w-full shrink-0 border-t border-line lg:w-[340px]">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.12em] text-subtle">{k}</dt>
                <dd className="text-end text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal className="group relative h-[300px] overflow-hidden rounded-sm border border-line md:h-[460px] lg:h-[620px]">
          <Image
            src="/img/case-control-room.webp"
            alt="غرفة تحكم لوجستية في دبي تعرض لوحات التوجيه المباشر بالذكاء الاصطناعي"
            fill
            priority
            sizes="(min-width: 1440px) 1288px, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </section>

      {/* Results band */}
      <section aria-label="نتائج المشروع" className="container-x py-16 lg:py-20">
        <ul className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {results.map((r) => (
            <li key={r.label} data-reveal className={`flex flex-col gap-2 ps-6 ${r.hl ? "border-s-2 border-primary" : "border-s border-line"}`}>
              <span
                data-count={r.value}
                data-suffix={r.suffix}
                className={`font-display text-[40px] leading-[48px] font-bold md:text-[56px] md:leading-[68px] ${r.hl ? "text-accent" : "text-fg"}`}
              >
                {r.text}
              </span>
              <span className="text-[15px] leading-[18px] text-muted">{r.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Baseline, timeframe, result */}
      <section aria-labelledby="summary-h" className="container-x pb-16 lg:pb-20">
        <h2 id="summary-h" className="sr-only">خط الأساس والإطار الزمني والنتيجة</h2>
        <dl data-reveal className="grid rounded-sm border border-line-strong bg-surface md:grid-cols-3">
          {summary.map(([k, v], i) => (
            <div key={k} className={`flex flex-col gap-2 p-6 md:p-7 ${i > 0 ? "border-t border-line md:border-t-0 md:border-s" : ""}`}>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">{k}</dt>
              <dd className="text-[15px] leading-[22px] text-fg">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <div className="border-t border-line">
        <div className="container-x flex gap-20 pt-16 pb-24 lg:pt-20 lg:pb-40">
          <aside className="hidden w-[220px] shrink-0 lg:block">
            <Toc items={toc} title="في هذه الصفحة" />
          </aside>
          <div className="flex min-w-0 flex-1 flex-col gap-14">
            <section id="challenge" aria-labelledby="challenge-h" className="flex scroll-mt-32 flex-col gap-5">
              <h2 id="challenge-h" data-reveal className="h2 text-fg">التحدي</h2>
              <p data-reveal className="text-lg leading-[30px] text-body">أكثر من 600 مسار يومي تُخطط في جداول البيانات، وكانت كل خطة تصبح قديمة بحلول العاشرة صباحًا.</p>
            </section>

            <section id="approach" aria-labelledby="approach-h" className="flex scroll-mt-32 flex-col gap-6">
              <h2 id="approach-h" data-reveal className="h2 text-fg">نهجنا</h2>
              <ol className="grid border-t border-line md:grid-cols-3">
                {phases.map((p, i) => (
                  <li
                    key={p.when}
                    data-reveal
                    className={`flex flex-col gap-2.5 py-6 md:pt-6 md:pb-0 ${i > 0 ? "border-t border-line md:border-t-0 md:border-s md:ps-6" : ""} ${i < 2 ? "md:pe-6" : ""}`}
                  >
                    <span className="font-mono text-xs text-accent">{p.when}</span>
                    <h3 className="font-display text-lg leading-[22px] font-bold text-fg">{p.title}</h3>
                    <p className="text-sm leading-[22px] text-muted">{p.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <Figure src="/img/pg-case-logistics.webp" alt="شاحنات توصيل مصطفة في مركز لوجستي قرب جبل علي في دبي عند الفجر" ratio="aspect-[16/8]" sizes="(min-width:1024px) 860px, 100vw" />

            <section id="before-after" aria-label="قبل وبعد" className="scroll-mt-32">
              <BeforeAfter />
            </section>

            <section id="whats-next" aria-label="رأي العميل" className="scroll-mt-32">
              <figure data-reveal className="flex flex-col gap-5 border-t border-line pt-10">
                <blockquote className="font-display text-[24px] leading-[34px] font-semibold text-fg md:text-[30px] md:leading-[42px]">
                  «أصبح مخططونا يقضون صباحهم في معالجة الحالات الاستثنائية، لا في إعداد جداول البيانات.»
                </blockquote>
                <figcaption className="text-sm text-muted">رئيس العمليات، مؤسسة لوجستية في الإمارات</figcaption>
              </figure>
            </section>
          </div>
        </div>
      </div>

      {/* More */}
      <nav aria-label="المزيد من جلف نكست ديجيتال" className="flex flex-col gap-4 px-3 pb-3 md:flex-row">
        <Link href="/ar/case-studies" className="group flex flex-1 flex-col gap-2.5 rounded-sm border border-line p-8 transition-colors hover:border-primary md:p-12">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span> جميع الدراسات
          </span>
          <span className="font-display text-[22px] leading-[30px] font-bold text-fg md:text-2xl">اطلع على جميع دراسات الحالة</span>
        </Link>
        <Link href="/ar/contact" className="group flex flex-1 flex-col gap-2.5 rounded-sm bg-primary-strong p-8 transition-[filter] hover:brightness-110 md:p-12">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F1EBDD]">
            الخطوة التالية <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>
          </span>
          <span className="font-display text-[22px] leading-[30px] font-bold text-white md:text-2xl">خطط لمشروع مماثل</span>
        </Link>
      </nav>
    </>
  );
}
