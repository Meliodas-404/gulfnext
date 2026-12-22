import { IndustryBands } from "@/components/IndustryBands";
import { WatchtowerReal } from "@/components/WatchtowerReal";
import { watchtowerReal } from "@/content/scenarios";
import { IndustryFeatures } from "@/components/IndustryFeatures";
import { piCopy, bbIndustries } from "@/content/productIndustries";
import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { bbCopy, bbScenarios, playerLabels } from "@/content/scenarios";
import Image from "next/image";
import clsx from "clsx";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { L } from "@/lib/i18n";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, SectionHead } from "@/components/ui";
import { IndustryModes } from "@/app/(site)/platforms/business-brain/_components/IndustryModes";

const path = "/platforms/business-brain";
const arUrl = `${site.url}/ar${path}`;
export const metadata = pageMeta({
  title: "بزنس برين، نظام تشغيل أعمال بالذكاء الاصطناعي لدول الخليج",
  description: "بزنس برين نظام تشغيل أعمال بالذكاء الاصطناعي للمبيعات والمالية والعمليات. بالعربية والإنجليزية، جاهز لضريبة القيمة المضافة، ومسعّر بالدرهم والريال.",
  path,
  locale: "ar",
  enTitle: "AI Business Operating System for the GCC",
});

const outcomes = [
  { title: "تنبيهات انخفاض المخزون", desc: "يكتشف بزنس برين انخفاض المخزون في الفروع قبل أن تفرغ الرفوف." },
  { title: "تحصيل النقد دون ملاحقة", desc: "تذكيرات دفع تلقائية ولبقة." },
  { title: "دفاتر جاهزة لضريبة القيمة المضافة", desc: "دفاتر جاهزة لضريبة القيمة المضافة تتم مطابقتها أثناء عملك." },
  { title: "موافقات من هاتفك", desc: "أوامر الشراء والخصومات والإجازات، تعتمدها من هاتفك." },
];

const steps = [
  { title: "الوكلاء يقرؤون الدفاتر", desc: "كل عملية بيع وفاتورة وحركة مخزون، لحظة بلحظة." },
  { title: "يقترحون مع ذكر الأسباب", desc: "«أعد طلب 200 وحدة، مخزون فرع القوز ينفد يوم الخميس.»" },
  { title: "والقرار لك", desc: "اعتمد أو عدّل أو ارفض، فلا شيء يتحرك دون موافقتك." },
];

const apps = [
  { img: "bb-app-orb", title: "Business Owner", desc: "نظرة المالك الشاملة على الشركة بأكملها." },
  { img: "bb-app-brain", title: "Ask", desc: "اسأل عن أي شيء بالعربية أو الإنجليزية، واحصل على إجابات من دفاترك." },
  { img: "bb-app-field", title: "Business Field", desc: "لمندوبي المبيعات: الزيارات والطلبات والتحصيل أثناء التنقل." },
  { img: "bb-app-counter", title: "Business Counter", desc: "نقطة بيع لكل فرع، مع فواتير ضريبة القيمة المضافة." },
  { img: "bb-app-saathi", title: "Business Saathi", desc: "رفيق الموظفين: الحضور والإجازات والمهام." },
  { img: "bb-app-console", title: "Business Console", desc: "الإدارة والأدوار والأجهزة وإعدادات الشركة." },
  { img: "bb-app-gateway", title: "Business Gateway", desc: "تسجيل دخول واحد ومجموعة صلاحيات واحدة لكل تطبيق أو نظام شريك أو مساعد ذكاء اصطناعي.", wide: true },
];

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "بزنس برين", alternateName: "Business Brain",
    applicationCategory: "BusinessApplication", operatingSystem: "iOS, Android, Web",
    description: "نظام تشغيل أعمال بالذكاء الاصطناعي للمبيعات والمالية والعمليات. بالعربية والإنجليزية، ومسعّر بالدرهم الإماراتي والريال السعودي.",
    url: arUrl, image: `${site.url}/img/bb-orb-256.webp`, inLanguage: "ar",
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList", inLanguage: "ar",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${site.url}/ar` },
      { "@type": "ListItem", position: 2, name: "المنصات", item: `${site.url}/ar/platforms` },
      { "@type": "ListItem", position: 3, name: "بزنس برين", item: arUrl },
    ],
  },
];

export default function BusinessBrainPageAr() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero: photo backdrop, always dark, white text */}
      <section aria-labelledby="bb-hero" className="relative overflow-hidden bg-navy-900">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div data-drift className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/img/bb-hero-ring.webp" alt="" fill priority sizes="100vw" className="object-cover object-top" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0.75)_0%,rgba(5,7,13,0.85)_60%,var(--navy-900)_100%)]" />
        </div>
        <div className="container-x relative flex flex-col items-center gap-8 pt-[130px] text-center lg:pt-[150px]">
          <Image src="/img/bb-orb-256.webp" alt="" width={88} height={88} className="size-[72px] animate-[spin_30s_linear_infinite] lg:size-[88px]" />
          <span className="font-mono text-xs tracking-[0.16em] text-primary">بزنس برين · نظام تشغيل أعمال بالذكاء الاصطناعي</span>
          <h1 id="bb-hero" className="h1 text-white">أنجز أكثر.<br />وأنفق أقل.</h1>
          <p className="lead max-w-[620px] text-[#F1EBDD]">نظام تشغيل الأعمال بالذكاء الاصطناعي للمبيعات والمالية والعمليات. بالعربية والإنجليزية، ومسعّر بالدرهم الإماراتي والريال السعودي.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={L("/contact", "ar")}>احجز عرضًا توضيحيًا</Button>
            <Button href={L("/contact?intent=demo", "ar")} variant="ghost" icon="none">اطلب الأسعار</Button>
          </div>
          <div data-reveal className="relative mt-6 aspect-[380/600] w-[300px] md:w-[380px]">
            <Image src="/img/bb-shot-home.webp" alt="الشاشة الرئيسية لبزنس برين تعرض المبيعات والنقد والمخزون" fill sizes="380px" className="object-contain object-top drop-shadow-[0_30px_60px_rgba(67,178,229,0.25)]" />
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section aria-label="النتائج" className="border-y border-line">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <li key={o.title} data-reveal className={clsx("flex flex-col gap-3.5 border-line px-6 py-10 transition-colors hover:bg-surface md:px-10 md:py-11", i < 3 && "lg:border-e", i % 2 === 0 && "sm:border-e", i < 2 && "border-b lg:border-b-0", i === 2 && "max-sm:border-b")}>
              <h3 className="font-display text-xl leading-7 font-bold text-fg">{o.title}</h3>
              <p className="text-sm leading-[22px] text-muted">{o.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Agents flow */}
      <section aria-labelledby="bb-agents" className="section-y">
        <div className="container-x flex flex-col items-center gap-14 lg:flex-row lg:justify-between lg:gap-[72px] xl:pe-[160px]">
          <div className="flex w-full flex-col gap-10 lg:w-[500px] lg:shrink-0">
            <div data-reveal className="flex flex-col gap-5">
              <Eyebrow>وكلاء الذكاء الاصطناعي</Eyebrow>
              <h2 id="bb-agents" className="h2 text-fg">الوكلاء يتابعون.<br />وأنت تقرر.</h2>
            </div>
            <ol className="flex flex-col border-b border-line">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal className="flex gap-5 border-t border-line py-[22px] transition-colors hover:bg-surface">
                  <span className="w-7 shrink-0 font-mono text-[13px] text-accent">0{i + 1}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-[19px] leading-7 font-bold text-fg">{s.title}</h3>
                    <p className="text-sm leading-[22px] text-muted">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="relative aspect-[400/640] w-full max-w-[400px] shrink-0">
            <Image src="/img/bb-shot-agents.webp" alt="مقترحات الوكلاء بانتظار الموافقة في بزنس برين" fill sizes="400px" className="object-contain object-top drop-shadow-[0_30px_60px_rgba(11,31,58,0.25)]" />
          </div>
        </div>
      </section>

      {/* App suite */}
      <section aria-labelledby="bb-suite" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <SectionHead eyebrow="مجموعة التطبيقات" title={<span id="bb-suite">لكل فريق تطبيقه الخاص.</span>} aside="سبعة تطبيقات. دفتر واحد. لكل دور." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {apps.map((a) => (
              <li key={a.title} data-reveal className={clsx("group flex flex-col gap-4 rounded-sm p-7", a.wide ? "bg-primary-strong sm:col-span-2" : "border border-line-strong bg-bg transition-colors hover:border-primary")}>
                <Image src={`/img/${a.img}.webp`} alt="" width={56} height={56} className="size-14 rounded-sm transition-transform duration-300 group-hover:scale-105" />
                <h3 dir="ltr" className={clsx("text-end font-display text-xl leading-6 font-bold", a.wide ? "text-white" : "text-fg")}>{a.title}</h3>
                <p className={clsx("text-sm leading-[22px]", a.wide ? "text-[#F1EBDD]" : "text-muted")}>{a.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Command centre */}
      <section aria-labelledby="bb-command" className="section-y relative overflow-hidden">
        <Image src="/img/bb-backdrop.webp" alt="" fill sizes="100vw" aria-hidden className="object-cover opacity-20" />
        <div className="container-x relative flex flex-col items-center gap-6 text-center">
          <div data-reveal className="flex flex-col items-center gap-6">
            <Eyebrow>مركز القيادة</Eyebrow>
            <h2 id="bb-command" className="h2 max-w-[700px] text-fg">كل الفروع. شاشة واحدة.</h2>
            <p className="max-w-[560px] text-lg leading-7 text-muted">المبيعات والنقد والمخزون لكل موقع، لحظة بلحظة.</p>
          </div>
          <div data-reveal className="relative mt-8 aspect-[1240/620] w-full max-w-[1240px] overflow-hidden rounded-sm border border-line-strong">
            <Image src="/img/bb-shot-command.webp" alt="لوحة مركز القيادة في بزنس برين تعرض مبيعات الفروع والنقد والمخزون مباشرة" fill sizes="(min-width: 1440px) 1240px, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </section>

      {/* For developers */}
      <section aria-labelledby="bb-dev" className="border-t border-line py-16">
        <div className="container-x flex flex-col gap-4 lg:flex-row lg:gap-20">
          <h2 id="bb-dev" className="font-mono text-xs tracking-[0.16em] text-accent lg:w-[440px] lg:shrink-0">للمطورين</h2>
          <p className="max-w-[720px] text-[15px] leading-7 text-muted">
            يربط Business Gateway الأنظمة الأخرى عبر واجهات REST البرمجية، و webhooks، والأحداث المرسلة من الخادم (SSE)، و WebSocket، وبروتوكول سياق النموذج (MCP) لمساعدي الذكاء الاصطناعي، وحزم تطوير البرمجيات. وتُشارك التفاصيل التقنية الكاملة خلال مرحلة الإعداد.
          </p>
        </div>
      </section>

      {/* Industry modes + CTA */}
      <WatchtowerReal c={watchtowerReal.ar} />
      <ScenarioPlayer id="bb-scenarios" title={bbCopy.ar.title} intro={bbCopy.ar.intro} scenarios={bbScenarios.ar} labels={playerLabels.ar} />
      <IndustryBands id="bb-band" rtl title="أين يعمل العقل التجاري." more="اعرف المزيد" items={bbIndustries.ar.map((x) => ({ id: x.id, name: x.label, desc: x.lead, href: `#bb-industries-${x.id}`, img: `/img/band-bb-${x.id}.webp` }))} />
      <IndustryFeatures id="bb-industries" title={piCopy.bb.ar.title} intro={piCopy.bb.ar.intro} tabsLabel={piCopy.bb.ar.tabs} industries={bbIndustries.ar} />
      <section aria-labelledby="bb-industry" className="p-3">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex flex-col gap-8 rounded-sm border border-line p-6 md:p-14 lg:flex-[1.2]">
            <div data-reveal className="flex flex-col gap-8">
              <Eyebrow>مصمم لقطاعك</Eyebrow>
              <h2 id="bb-industry" className="h2 text-fg">اختر قطاعك. واحصل على وحداتك.</h2>
            </div>
            <IndustryModes />
          </div>
          <div data-reveal className="flex flex-col justify-between gap-12 rounded-sm bg-[linear-gradient(160deg,#0F6FA6_0%,var(--navy-900)_100%)] p-6 md:p-14 lg:flex-1">
            <Image src="/img/bb-orb-256.webp" alt="" width={72} height={72} className="size-[72px]" />
            <div className="flex flex-col gap-6">
              <p className="h2 text-white">شاهد شركتك كلها في عقل واحد.</p>
              <p className="text-base leading-[26px] text-[#F1EBDD]">30 دقيقة، باستخدام بياناتك أنت.</p>
              <div><Button href={L("/contact", "ar")} variant="light">احجز عرضًا توضيحيًا</Button></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
