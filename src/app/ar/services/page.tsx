import Image from "next/image";
import { HeroImage } from "@/components/HeroImage";
import { Figure } from "@/components/Figure";
import clsx from "clsx";
import { FileCheck, Clock, Users, Wrench, ShieldCheck, Zap } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, practices as sitePractices } from "@/lib/site";
import { TechIcon } from "@/components/TechIcon";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, TextLink } from "@/components/ui";
import { tr } from "@/lib/i18n";
import { PracticeTabs } from "@/app/(site)/services/_components/PracticeTabs";
import { practiceIcons } from "@/app/(site)/services/_components/practiceIcons";
import { Faq } from "@/app/(site)/services/_components/Faq";
import { ScopeForm } from "@/app/(site)/services/_components/ScopeForm";

export const metadata = pageMeta({
  title: "خدمات البرمجيات والذكاء الاصطناعي والسحابة والأمن",
  description:
    "تطوير البرمجيات وذكاء اصطناعي بالعربية وسحابة داخل المنطقة وأمن سيبراني وفرق عمل مخصصة لمؤسسات الخليج، بعقود سعر ثابت أو حسب الوقت أو صيانة سنوية.",
  path: "/services",
  locale: "ar",
  enTitle: "Software, AI, Cloud and Security Services",
});

type PracticeId = (typeof sitePractices)[number]["id"];
type Copy = { title: string; body: string; items: string[]; img?: string; alt?: string };

const copy: Record<PracticeId, Copy> = {
  software: {
    title: "برمجيات تتحدث لغة سوقك.",
    body: "تطبيقات وأنظمة مؤسسية تدعم الكتابة من اليمين إلى اليسار، ومرتبطة بالهوية الرقمية الإماراتية ونفاذ وأنظمة الدفع المحلية.",
    items: ["تطبيقات الويب والجوال", "أنظمة تخطيط الموارد وإدارة العملاء", "التجارة الإلكترونية والبوابات", "واجهات البرمجة وتكامل الأنظمة", "تصميم تجربة المستخدم والواجهات بالعربية والإنجليزية", "تحديث الأنظمة القديمة"],
    img: "/img/practice-software.webp", alt: "حاسوب محمول وهاتف زجاجيان يعرضان شاشات تطبيقات مؤسسية",
  },
  ai: {
    title: "ذكاء اصطناعي يعمل بالعربية.",
    body: "وكلاء وبشر رقميون وأتمتة مدربة على بياناتك، تتقن اللهجة الخليجية والإنجليزية، وتُنشر بأمان.",
    items: ["وكلاء ومساعدون ذكيون", "بشر رقميون وأكشاك خدمة", "معالجة اللغة العربية والتعرف على النصوص والكلام", "أتمتة سير العمل (RPA)", "التحليلات التنبؤية", "نشر نماذج لغوية خاصة"],
    img: "/img/practice-ai.webp", alt: "رأس زجاجي لامع للذكاء الاصطناعي بدماغ عصبي متوهج",
  },
  cloud: {
    title: "سحابة تبقى داخل المنطقة.",
    body: "انتقل إلى سحابة داخل المنطقة أو خوادم خاصة، مع التحكم في التكاليف واستمرارية التشغيل وموقع البيانات.",
    items: ["الترحيل إلى السحابة", "إقامة البيانات في الإمارات والسعودية", "DevOps والتكامل والنشر المستمر", "Kubernetes والحاويات", "بنية تحتية خاصة بوحدات GPU", "إدارة التكاليف السحابية"],
    img: "/img/practice-cloud.webp", alt: "خزانة خوادم زرقاء لامعة تحت سحابة زجاجية",
  },
  security: {
    title: "أمن يمكنك إثباته.",
    body: "تقييم وحماية ومراقبة وفق معايير ضمان المعلومات في الإمارات وضوابط الهيئة الوطنية للأمن السيبراني وقوانين حماية البيانات الشخصية في الإمارات والسعودية.",
    items: ["التقييمات الأمنية", "اختبار الاختراق", "المراقبة الأمنية (SOC)", "الامتثال لقوانين حماية البيانات وضوابط الهيئة", "إدارة الهوية والصلاحيات (IAM)", "الاستجابة للحوادث"],
    img: "/img/practice-security.webp", alt: "قفل زجاجي داخل قبة حماية",
  },
  teams: {
    title: "فريقك، بقدرات أوسع.",
    body: "متخصصون ينضمون إلى دوراتك وأدواتك وساعات عملك. أنت تقود العمل، ونحن نتولى التوظيف والاحتفاظ بالكفاءات.",
    items: ["مهندسو برمجيات", "مديرو مشاريع", "مصممو واجهات وتجربة مستخدم", "متخصصو بيانات وذكاء أعمال", "مهندسو ضمان الجودة", "مهندسو DevOps"],
    img: "/img/svc-teams-glass.webp", alt: "أيقونة زجاجية لثلاثة أشخاص يقفون معًا كفريق",
  },
};

const practices = sitePractices.map((p) => ({ id: p.id, name: tr(p.id, "ar"), label: tr(p.id, "ar"), ...copy[p.id] }));

/** Tool names stay in Latin; TechIcon is keyed by the English name, so only generic items get an Arabic label. */
const techAr: Record<string, string> = {
  "C# and .NET": "C# و .NET",
  "Native iOS (Swift)": "iOS أصلي (Swift)",
  "Native Android (Kotlin)": "Android أصلي (Kotlin)",
  "CI/CD pipelines": "مسارات CI/CD",
  WAF: "جدار حماية تطبيقات الويب (WAF)",
  "Data warehouses": "مستودعات البيانات",
  "ETL pipelines": "مسارات ETL",
  "Machine learning": "تعلم الآلة",
};

const tech = [
  { title: "اللغات وأطر العمل", items: ["TypeScript", "JavaScript", "Python", "Java", "C# and .NET", "PHP", "React", "Next.js", "Angular", "Node.js", "Laravel", "Django"] },
  { title: "الجوال", items: ["Flutter", "React Native", "Native iOS (Swift)", "Native Android (Kotlin)"] },
  { title: "السحابة وDevOps والأمن", items: ["Docker", "Kubernetes", "AWS", "Microsoft Azure", "Google Cloud", "CI/CD pipelines", "WAF"] },
  { title: "البيانات والتحليلات", items: ["PostgreSQL", "SQL Server", "MongoDB", "Data warehouses", "ETL pipelines", "Power BI", "Machine learning"] },
];

const models = [
  { icon: FileCheck, title: "مشاريع بسعر ثابت", body: "مرحلة استكشاف قصيرة، ثم نطاق وجدول زمني وعرض سعر ثابت متفق عليه. الأنسب عندما تكون المتطلبات واضحة." },
  { icon: Clock, title: "حسب الوقت والموارد", body: "تدفع مقابل ساعات العمل الفعلية بفاتورة شهرية. الأنسب عندما يتغير النطاق مع تقدم العمل." },
  { icon: Users, title: "فريق مخصص", body: "مهندسون ومصممون ومحللون يعملون على منتجك وحده، ضمن دوراتك." },
  { icon: Wrench, title: "الصيانة والدعم (AMC)", body: "عقد سنوي للإصلاحات والتحديثات والمراقبة والتحسينات الصغيرة بعد الإطلاق." },
];

const stepImg = ["/img/step-discover.webp", "/img/step-pilot.webp", "/img/step-deploy.webp", "/img/step-scale.webp"];

const steps = [
  { n: "01", t: "الاستكشاف", d: "مكالمة قصيرة لتحديد أهدافك وقيودك." },
  { n: "02", t: "التجربة", d: "نسخة تجريبية عاملة على محتواك، بالعربية والإنجليزية." },
  { n: "03", t: "النشر", d: "على سحابة داخل المنطقة أو في مقرك، ومتكاملة مع أنظمتك." },
  { n: "04", t: "التوسع", d: "دعم مستمر وتحسين وحالات استخدام جديدة." },
];

const faqs = [
  { q: "هل يمكنكم العمل مع أنظمتنا الحالية؟", a: "نعم. نتكامل مع SAP وOracle وMicrosoft Dynamics وSalesforce والهوية الرقمية الإماراتية ونفاذ وأنظمة الفوترة الإلكترونية الوطنية، عبر واجهاتها الرسمية متى توفرت." },
  { q: "هل تقدمون مشاريع بسعر ثابت؟", a: "نعم. بعد مرحلة استكشاف قصيرة نتفق على نطاق واضح وجدول زمني وعرض سعر ثابت. أما العمل حسب الوقت والموارد والفرق المخصصة فيُفوتر شهريًا." },
  { q: "ما أطر الامتثال التي تغطونها؟", a: "نصمم وفق معايير ضمان المعلومات في الإمارات وضوابط الهيئة الوطنية للأمن السيبراني وقواعد السحابة لدى البنوك المركزية، وقوانين حماية البيانات الشخصية في الإمارات والسعودية، مع استضافة البيانات داخل المنطقة عند الحاجة." },
  { q: "هل يمكنكم توفير فريق مخصص؟", a: "نعم. نوفر مهندسين ومديري مشاريع ومصممي واجهات وتجربة مستخدم ومتخصصي بيانات وذكاء أعمال، يعملون ضمن دوراتك ويرفعون تقاريرهم إلى قائد فريقك." },
  { q: "كيف تحمون شيفرتنا وبياناتنا؟", a: "نوقع اتفاقية عدم إفصاح قبل أي نقاش تفصيلي، وينص العقد على نقل الملكية الفكرية للأعمال التي نبنيها لك إلى شركتك." },
  { q: "ما الدعم الذي تقدمونه بعد الإطلاق؟", a: "عقد صيانة ودعم (AMC) يشمل الإصلاحات والتحديثات والمراقبة والتحسينات الصغيرة، مع أوقات استجابة متفق عليها كتابيًا." },
];

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${site.url}/ar` },
    { "@type": "ListItem", position: 2, name: "الخدمات", item: `${site.url}/ar/services` },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "ar",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const serviceLd = practices.map((p) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  inLanguage: "ar",
  name: p.name,
  description: p.body,
  serviceType: p.items,
  provider: { "@id": `${site.url}/#org` },
  areaServed: ["AE", "SA", "QA", "KW", "OM", "BH"],
  availableLanguage: ["en", "ar"],
  url: `${site.url}/ar/services#${p.id}`,
}));

export default function ArServicesPage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={faqLd} />
      {serviceLd.map((d, i) => <JsonLd key={i} data={d} />)}

      {/* Hero */}
      <section aria-labelledby="services-title" className="p-2 md:p-3">
        <div className="relative flex min-h-[640px] flex-col justify-end overflow-hidden rounded-sm bg-navy-900 px-5 pt-32 pb-16 md:px-10 lg:h-[680px] lg:px-16">
          <div className="absolute inset-0 overflow-hidden" aria-hidden>
            <div data-drift className="absolute -inset-y-[10%] inset-x-0">
              <HeroImage name="services-hero-riyadh" position="30% 40%" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(270deg,color-mix(in_oklab,var(--navy-900)_95%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_50%,color-mix(in_oklab,var(--navy-900)_10%,transparent)_85%)] max-md:bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_55%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_75%,transparent)_55%,color-mix(in_oklab,var(--navy-900)_92%,transparent)_100%)]" />
          </div>
          <div className="relative flex max-w-[760px] flex-col gap-6">
            <h1 id="services-title" data-reveal className="h1 text-white">البرمجيات والذكاء الاصطناعي والسحابة والأمن والفرق المخصصة لمؤسسات الخليج</h1>
            <p data-reveal className="lead max-w-[580px] text-white/85">خمس ممارسات، بالعربية والإنجليزية، ومستضافة داخل المنطقة.</p>
          </div>
        </div>
      </section>

      <div className="relative">
        <PracticeTabs />

        {practices.map((p, i) => {
          const Icon = practiceIcons[p.id];
          return (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="group scroll-mt-28">
              <div className={clsx("container-x grid gap-8 py-16 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:py-20 lg:grid-cols-[380px_1fr] lg:gap-16 lg:group-hover:-translate-y-1", i > 0 && "border-t border-line")}>
                <div data-reveal className="flex flex-col gap-5">
                  <span className="flex size-16 items-center justify-center rounded-sm border border-line bg-surface text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden className="icon-draw size-8" strokeWidth={1.5} />
                  </span>
                  <p className="font-display text-lg font-semibold text-fg">{p.name}</p>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-[0_24px_60px_rgba(11,31,58,0.15)]">
                    <Image src={`/img/home-practice-${p.id}.webp`} alt="" fill sizes="(min-width:1024px) 380px, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  </div>
                </div>
                <div className="flex min-w-0 flex-col gap-7">
                  <h2 id={`${p.id}-title`} data-reveal className="h2 text-fg">{p.title}</h2>
                  <p data-reveal className="text-[17px] leading-7 text-muted">{p.body}</p>
                  <ul data-reveal className="grid border-t border-line sm:grid-cols-2">
                    {p.items.map((it) => (
                      <li key={it} className="border-b border-line py-3.5 text-[15px] text-fg transition-colors hover:text-accent">
                        <span aria-hidden className="text-accent">‹ </span>{it}
                      </li>
                    ))}
                  </ul>
                  <div data-reveal className="flex flex-wrap items-center gap-8">
                    <TextLink href={`/ar/services/${p.id}`}>{`اكتشف ${p.name}`}</TextLink>
                    <TextLink href="#scope">{p.id === "teams" ? "حدد فريقك" : "حدد مشروعك"}</TextLink>
                    <TextLink href="#engagements" className="text-body!">نماذج التعاقد</TextLink>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Technology */}
      <section id="technology" aria-labelledby="tech-title" className="section-y mt-16 scroll-mt-24 bg-navy-900">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex max-w-[760px] flex-col gap-5">
            <h2 id="tech-title" className="h2 text-white">التقنيات التي نبني عليها.</h2>
            <p className="text-[17px] leading-7 text-white/80">أدوات مجربة وواسعة الدعم، ليتمكن فريقك من صيانة ما نسلمه.</p>
          </div>
          <div data-reveal>
            <Figure src="/img/pg-services-technology.webp" alt="محطة عمل مطور تعرض شيفرة برمجية ولوحة Kubernetes على شاشتين" ratio="aspect-[16/6]" className="bg-navy-700" />
          </div>
          <div className="grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 md:grid-cols-2">
            {tech.map((g) => (
              <div key={g.title} data-reveal className="flex flex-col gap-5 bg-navy-900 p-8">
                <h3 className="font-display text-xl font-bold text-white">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 rounded-sm border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-white/90 transition-colors hover:border-white/35 hover:bg-white/[0.08]"><TechIcon name={t} /><span dir={techAr[t] ? undefined : "ltr"}>{techAr[t] ?? t}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section id="engagements" aria-labelledby="engage-title" className="section-y scroll-mt-24 bg-sand-100">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>نماذج التعاقد</Eyebrow>
            <h2 id="engage-title" className="h2 text-fg">تعاقد بالطريقة التي تناسبك.</h2>
          </div>
          <Figure src="/img/pg-services-engagements.webp" alt="زملاء من الإمارات والخليج وجنوب آسيا يخططون لمشروع في مكتب بدبي" ratio="aspect-[16/6]" />
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {models.map((m) => (
              <li key={m.title} data-reveal className="group flex flex-col gap-4 bg-surface p-8 transition-colors hover:bg-surface-2">
                <m.icon aria-hidden className="size-7 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                <h3 className="pt-4 font-display text-xl font-bold text-fg">{m.title}</h3>
                <p className="text-base leading-6 text-muted">{m.body}</p>
              </li>
            ))}
          </ul>
          <ul data-reveal className="flex flex-col gap-4 text-base text-body md:flex-row md:gap-10">
            <li className="flex items-center gap-3"><ShieldCheck aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.6} />اتفاقية عدم إفصاح قبل التفاصيل، والملكية الفكرية لما نبنيه لك.</li>
            <li className="flex items-center gap-3"><Zap aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.6} />انضمام سريع إلى أدواتك ودوراتك.</li>
          </ul>
        </div>
      </section>

      {/* Four steps */}
      <section aria-labelledby="steps-title" className="section-y">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>من العرض إلى التشغيل</Eyebrow>
            <h2 id="steps-title" className="h2 text-fg">كيف ينتقل المشروع من أول مكالمة إلى التشغيل</h2>
          </div>
          <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.n} data-reveal className="group flex flex-col gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={stepImg[i]} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <span className="absolute start-4 top-4 rounded-sm bg-navy-900/80 px-2.5 py-1 font-display text-sm font-semibold text-white backdrop-blur">{s.n}</span>
                </div>
                <div className="flex flex-col gap-2 border-t-2 border-line pt-4 transition-colors duration-300 group-hover:border-primary">
                  <h3 className="font-display text-xl font-bold text-fg">{s.t}</h3>
                  <p className="text-base leading-6 text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="section-y bg-sand-100">
        <div className="container-x grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-20">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>الأسئلة الشائعة</Eyebrow>
            <h2 id="faq-title" className="h2 text-fg">أسئلة شائعة.</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Scope form */}
      <section id="scope" aria-labelledby="scope-title" className="relative scroll-mt-24 overflow-hidden bg-navy-900 py-24 lg:py-28">
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center lg:gap-20">
          <div className="flex flex-col gap-7">
            <h2 id="scope-title" data-reveal className="h2 text-white">لنحدد النطاق معًا.</h2>
            <ol className="flex flex-col gap-4">
              {["أخبرنا بما تحتاجه", "يرد عليك مختص أول خلال يوم عمل واحد", "احصل على نطاق وجدول زمني وعرض سعر واضح"].map((t) => (
                <li key={t} data-reveal className="flex items-center gap-4 text-base text-white/90">
                  <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-[#43B2E5]" />{t}
                </li>
              ))}
            </ol>
          </div>
          <ScopeForm />
        </div>
      </section>
    </>
  );
}
