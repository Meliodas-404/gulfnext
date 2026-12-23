import { IndustryBands } from "@/components/IndustryBands";
import { IndustryFeatures } from "@/components/IndustryFeatures";
import { piCopy, betoIndustries } from "@/content/productIndustries";
import { BetoLoop } from "@/components/BetoLoop";
import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { betoCopy, betoScenarios, playerLabels } from "@/content/scenarios";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { L } from "@/lib/i18n";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, SectionHead } from "@/components/ui";
import { BetoHero } from "@/app/(site)/platforms/beto/_components/BetoHero";

const path = "/platforms/beto";
const arUrl = `${site.url}/ar${path}`;
export const metadata = pageMeta({
  title: "بيتو، سحابة ذكاء اصطناعي خاصة لمؤسسات الخليج",
  description: "بيتو سحابة ذكاء اصطناعي خاصة مستضافة في الخليج، أو في سحابتك في الإمارات أو السعودية، أو على خوادمك. بياناتك ونماذجك ومفاتيحك تبقى لك.",
  path,
  locale: "ar",
  enTitle: "Beto Private AI Cloud for GCC Enterprises",
});

const runs = [
  { img: "beto-run-hosted", tag: "A · مستضافة", title: "نستضيفها لك", desc: "نستضيفها ونشغلها نيابة عنك. أسرع طريقة للبدء." },
  { img: "beto-run-cloud-gn", tag: "B · سحابتك", title: "سحابة داخل المنطقة", desc: "تُنشر في بيئتك السحابية الخاصة في الإمارات أو السعودية." },
  { img: "beto-run-dc", tag: "C · في مقرك", title: "مركز بياناتك", desc: "تعمل على خوادمك الخاصة للفرق الخاضعة للتنظيم." },
];

const industries = [
  { img: "beto-ind-bank", title: "البنوك", desc: "أسئلة وأجوبة الامتثال ومراجعة اعرف عميلك" },
  { img: "beto-ind-gov", title: "الحكومة", desc: "ذكاء اصطناعي سيادي على خوادمك" },
  { img: "beto-ind-health", title: "الرعاية الصحية", desc: "بيانات المرضى تبقى على خوادمك" },
];

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "بيتو", alternateName: "Beto",
    applicationCategory: "BusinessApplication", operatingSystem: "Linux, Cloud, On premise",
    description: "سحابة ذكاء اصطناعي خاصة للمؤسسات باستضافتنا أو في سحابة داخل المنطقة أو في مقر المؤسسة.",
    url: arUrl, image: `${site.url}/img/logo-beto.webp`, inLanguage: "ar",
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList", inLanguage: "ar",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${site.url}/ar` },
      { "@type": "ListItem", position: 2, name: "المنصات", item: `${site.url}/ar/platforms` },
      { "@type": "ListItem", position: 3, name: "بيتو", item: arUrl },
    ],
  },
];

const box = "rounded-sm border px-4 py-3 text-sm leading-[20px]";

export default function BetoPageAr() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <BetoHero />

      {/* Data path compare */}
      <section aria-labelledby="beto-compare" className="section-y">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>أين تذهب بياناتك</Eyebrow>
            <h2 id="beto-compare" className="h2 text-fg">الذكاء الاصطناعي العام مقابل بيتو.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div data-reveal className="flex flex-col gap-7 rounded-sm border border-line p-6 md:p-10">
              <h3 className="font-mono text-xs tracking-[0.14em] text-subtle">أدوات الذكاء الاصطناعي العامة</h3>
              <div className="flex flex-wrap items-center gap-3" aria-label="ملفاتك تذهب إلى خوادم في الخارج، وربما تُستخدم للتدريب">
                <span className={`${box} border-line-strong text-fg`}>ملفاتك</span>
                <span aria-hidden className="font-mono text-sm text-danger">← ← ←</span>
                <span className={`${box} border-dashed border-danger text-fg`}>خوادم في الخارج</span>
                <span aria-hidden className="font-mono text-sm text-danger">←</span>
                <span className={`${box} border-dashed border-line-strong text-muted`}>تدريب؟</span>
              </div>
              <ul className="flex flex-col gap-3 text-[15px] text-muted">
                <li>✕ البيانات تغادر الإمارات أو السعودية</li>
                <li>✕ غموض حول مدة الاحتفاظ والاستخدام في التدريب</li>
                <li>✕ نموذج مزود واحد، وسعر مزود واحد</li>
              </ul>
            </div>
            <div data-reveal className="flex flex-col gap-7 rounded-sm border border-primary bg-primary/[0.06] p-6 md:p-10">
              <h3 className="font-mono text-xs tracking-[0.14em] text-accent">بيتو للذكاء الاصطناعي الخاص</h3>
              <div className="flex flex-wrap items-center gap-3" aria-label="ملفاتك تبقى على بيتو الخاص بك">
                <span className={`${box} border-line-strong text-fg`}>ملفاتك</span>
                <span aria-hidden className="font-mono text-sm text-accent">←</span>
                <span className={`${box} border-primary bg-primary font-semibold text-on-primary`}>بيتو الخاص بك · استضافتنا أو خوادمك</span>
              </div>
              <ul className="flex flex-col gap-3 text-[15px] text-fg">
                <li>✓ البيانات تبقى على البنية التحتية التي تختارها</li>
                <li>✓ لا تُستخدم بياناتك لتدريب نماذج مشتركة</li>
                <li>✓ بدّل النماذج بتغيير إعداد، لا بإعادة البناء</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Where it runs */}
      <section aria-labelledby="beto-runs" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <SectionHead eyebrow="أين تعمل" title={<span id="beto-runs">ثلاث طرق للنشر.</span>} aside="منظومة بيتو نفسها، أينما تقتضي أنظمتك أن تكون." />
          <ul className="grid gap-10 md:grid-cols-3 md:gap-4">
            {runs.map((r) => (
              <li key={r.tag} data-reveal className="group flex flex-col gap-4">
                <div className="relative h-[240px] overflow-hidden rounded-sm border border-line lg:h-[300px]">
                  <Image src={`/img/${r.img}.webp`} alt={`${r.title}: ${r.desc}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{r.tag}</span>
                <h3 className="font-display text-[22px] leading-8 font-bold text-fg">{r.title}</h3>
                <p className="text-sm leading-[22px] text-muted">{r.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Knowledge hub demo */}
      <ScenarioPlayer id="beto-scenarios" title={betoCopy.ar.title} intro={betoCopy.ar.intro} scenarios={betoScenarios.ar} labels={playerLabels.ar} />
      <IndustryBands id="beto-band" rtl title="أين يعمل بيتو." more="اعرف المزيد" items={betoIndustries.ar.map((x) => ({ id: x.id, name: x.label, desc: x.lead, href: `#beto-industries-${x.id}`, img: `/img/band-beto-${x.id}.webp` }))} />
      <IndustryFeatures id="beto-industries" title={piCopy.beto.ar.title} intro={piCopy.beto.ar.intro} tabsLabel={piCopy.beto.ar.tabs} industries={betoIndustries.ar} />
      <section id="knowledge" aria-labelledby="beto-kh" className="section-y">
        <div className="container-x flex flex-col items-center gap-12 lg:flex-row lg:gap-[72px]">
          <div data-reveal className="flex flex-col gap-6 lg:w-[480px] lg:shrink-0">
            <BetoLoop label="بيتو، مساعد الذكاء الاصطناعي الخاص، متحركاً" className="size-28 rounded-full shadow-[0_20px_60px_rgba(241,98,34,0.35)] ring-1 ring-white/10 md:size-36" />
            <Eyebrow>مركز المعرفة</Eyebrow>
            <h2 id="beto-kh" className="h2 text-fg">إجابات مع مصادرها.</h2>
            <p className="text-[17px] leading-7 text-muted">يقرأ مستنداتك ويستشهد بالصفحة الدقيقة.</p>
          </div>
          <div data-reveal className="flex w-full flex-1 flex-col gap-4 rounded-sm border border-line-strong bg-surface p-5 md:p-7" aria-label="إجابة مركز المعرفة بالعربية مع المصادر">
            <div className="flex justify-end">
              <p className="rounded-sm bg-primary px-4 py-3 font-arabic text-base leading-6 text-on-primary">
                ما هي سياسة الإجازة السنوية للموظفين الجدد؟
              </p>
            </div>
            <div className="flex gap-3">
              <BetoLoop className="size-9 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-3 rounded-sm border border-line bg-bg p-4">
                <p className="font-arabic text-[15px] leading-[26px] text-fg">
                  يستحق الموظف الجديد ٢٢ يوم عمل سنوياً بعد إكمال فترة التجربة البالغة ستة أشهر.
                </p>
                <ul className="flex flex-wrap justify-end gap-2" aria-label="المصادر">
                  {["HR Policy 2026.pdf · p.14", "Offer Template AR.docx · §3"].map((s) => (
                    <li key={s} dir="ltr" className="cursor-default rounded-sm border border-primary/40 px-2.5 py-1.5 font-mono text-[11px] text-accent transition-colors hover:border-primary hover:bg-primary/10">{s}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-mono text-[11px] text-subtle">
              <span>● في مقرك · البيانات بقيت داخل الموقع</span>
            </div>
          </div>
        </div>
      </section>

      {/* Industries + CTA */}
      <section aria-labelledby="beto-cta" className="flex flex-col gap-4 px-3 pb-3">
        <ul className="grid gap-4 sm:grid-cols-3" aria-label="القطاعات">
          {industries.map((d) => (
            <li key={d.title} data-reveal className="group relative flex h-[300px] flex-col justify-end gap-1.5 overflow-hidden rounded-sm p-6 lg:h-[360px]">
              <Image src={`/img/${d.img}.webp`} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0)_40%,rgba(5,7,13,0.92)_100%)]" />
              <h3 className="relative font-display text-[22px] leading-8 font-bold text-white">{d.title}</h3>
              <p className="relative text-[13px] leading-5 text-white/70">{d.desc}</p>
            </li>
          ))}
        </ul>
        <div data-reveal className="flex flex-col items-start gap-8 rounded-sm bg-[linear-gradient(240deg,#087A5F_0%,var(--navy-900)_100%)] p-8 md:flex-row md:items-center md:justify-between md:p-16">
          <h2 id="beto-cta" className="h2 max-w-[640px] text-white">امتلك ذكاءك الاصطناعي، من اليوم الأول.</h2>
          <Button href={L("/contact", "ar")} variant="light" size="lg">احجز جلسة تعريفية</Button>
        </div>
      </section>
    </>
  );
}
