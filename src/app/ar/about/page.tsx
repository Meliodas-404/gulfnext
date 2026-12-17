import Image from "next/image";
import { Figure } from "@/components/Figure";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { Socials } from "@/components/Socials";
import { Portrait } from "@/components/LeaderCard";
import { leaders, leaderHeading, leaderSub, leaderLocation } from "@/content/leaders";

export const metadata = pageMeta({
  title: "عن جلف نكست ديجيتال، دبي والرياض",
  description: "جلف نكست ديجيتال شركة تقنية خليجية تصمم وتبني وتشغّل حلول الذكاء الاصطناعي والبرمجيات والسحابة والأمن بالعربية أولًا، مع إبقاء البيانات في الخليج.",
  path: "/about",
  locale: "ar",
  enTitle: "About GulfNext Digital, Dubai and Riyadh",
});

const values = [
  { t: "العربية أولًا", d: "كل شاشة ومستند ونموذج يعمل بالعربية قبل إطلاقه، لا كإضافة لاحقة." },
  { t: "البيانات تبقى في الخليج", d: "نستضيف افتراضيًا في مناطق الإمارات أو السعودية أو على خوادمك، بما يتوافق مع قوانين حماية البيانات المحلية." },
  { t: "نشغّل ما نبنيه", d: "نشغّل منصاتنا بأنفسنا، لذا نصمم للسنوات التي تلي الإطلاق، لا للإطلاق وحده." },
  { t: "نتائج قابلة للقياس", d: "نتفق على المؤشرات المهمة منذ البداية ونرفع التقارير عنها بوضوح." },
  { t: "ملكيتك الفكرية لك", d: "اتفاقيات عدم الإفصاح ووضوح ملكية الملكية الفكرية معيار ثابت. ما نبنيه لك ملك لك." },
];

const agendas = [
  { t: "استراتيجية الإمارات الوطنية للذكاء الاصطناعي 2031", d: "ذكاء اصطناعي بالعربية أولًا للخدمات الحكومية والخاصة." },
  { t: "رؤية السعودية 2030", d: "تحول رقمي مع إبقاء البيانات داخل المملكة." },
];

const crumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  inLanguage: "ar",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${site.url}/ar` },
    { "@type": "ListItem", position: 2, name: "من نحن", item: `${site.url}/ar/about` },
  ],
};

export default function AboutPageAr() {
  return (
    <>
      <JsonLd data={crumbLd} />

      {/* Hero */}
      <section aria-labelledby="about-title" className="relative flex min-h-[640px] items-end overflow-hidden bg-navy-900 pt-40 pb-20 lg:min-h-[760px] lg:pb-24">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div data-parallax="0.15" className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/img/about-hero.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-70" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_40%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_80%,transparent)_55%,var(--navy-900)_100%)]" />
        </div>
        <div className="container-x relative flex flex-col gap-8">
          <span data-reveal className="font-mono text-xs text-[#2FB7AE]">عن جلف نكست ديجيتال</span>
          <h1 id="about-title" data-reveal className="h1 max-w-[1100px] text-white">من الخليج.<br />للخليج.</h1>
          <p data-reveal className="max-w-[620px] border-t border-white/15 pt-8 text-lg leading-[30px] text-white/85">
            شركة تقنية خليجية. نصمم ونبني ونشغّل حلول الذكاء الاصطناعي والبرمجيات والسحابة والأمن للمؤسسات والجهات الحكومية، بالعربية والإنجليزية.
          </p>
        </div>
      </section>

      {/* Story, vision, mission */}
      <section aria-labelledby="story-title" className="container-x section-y grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div data-reveal className="flex flex-col gap-5">
          <Eyebrow>قصتنا</Eyebrow>
          <h2 id="story-title" className="h2 text-fg">أُسست لتعمل التقنية كما ينبغي في المنطقة.</h2>
          <p className="text-[17px] leading-7 text-body">
            بدأت جلف نكست ديجيتال من ملاحظة بسيطة: معظم التقنيات تصل إلى الخليج مصممة لمكان آخر. الواجهات تتعطل بالعربية، والبيانات تغادر المنطقة، والمورّد يختفي بعد الإطلاق.
          </p>
          <p className="text-[17px] leading-7 text-body">
            فقررنا أن نعمل بطريقة مختلفة: شريك واحد يصمم أنظمتك ويبنيها ويشغّلها، بالعربية أولًا، مع إبقاء بياناتك في الخليج.
          </p>
          <Figure src="/img/pg-about-story.webp" alt="فريق من جلف نكست ديجيتال يعمل في استوديو بدبي تزينه ألواح المشربية ويظهر برج خليفة في الخلفية" ratio="aspect-[16/9]" sizes="(min-width:1024px) 620px, 100vw" />
          <dl className="mt-2 grid gap-4 border-t border-line pt-6 text-[15px] sm:grid-cols-2">
            <div><dt className="text-muted">الكيان القانوني</dt><dd dir="ltr" className="text-end font-semibold text-fg">{site.legalName}</dd></div>
            <div><dt className="text-muted">المكتب الرئيسي</dt><dd className="font-semibold text-fg">الخليج التجاري، دبي، الإمارات</dd></div>
          </dl>
        </div>
        <div className="flex flex-col gap-4">
          <div data-reveal className="rounded-sm bg-navy-900 p-8 text-white">
            <span className="font-mono text-xs text-[#2FB7AE]">الرؤية</span>
            <p className="mt-3 font-display text-2xl leading-8 font-semibold">خليج تُبنى فيه أفضل التقنيات هنا، بالعربية، للناس الذين يستخدمونها.</p>
          </div>
          <div data-reveal className="rounded-sm border border-line bg-surface p-8">
            <span className="font-mono text-xs text-accent">الرسالة</span>
            <p className="mt-3 font-display text-2xl leading-8 font-semibold text-fg">تصميم وبناء وتشغيل حلول موثوقة في الذكاء الاصطناعي والبرمجيات والسحابة والأمن لمؤسسات الخليج، وتحمّل المسؤولية عن أدائها.</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-10">
          <SectionHead eyebrow="قيمنا" title={<span id="values-title">ما نلتزم به.</span>} />
          <Figure src="/img/pg-about-values.webp" alt="زميلان بالكندورة والعباءة يضعان ملاحظات على لوح أبيض في مكتب خليجي" ratio="aspect-[16/6]" />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.t} data-reveal className="flex flex-col gap-3 rounded-sm border border-line bg-surface p-6">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="font-display text-xl font-semibold text-fg">{v.t}</h3>
                <p className="text-[15px] leading-6 text-muted">{v.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why GulfNext (old /why-us redirects here) */}
      <section id="why-gulfnext" aria-labelledby="why-title" className="scroll-mt-28 bg-navy-900 text-white">
        <div className="container-x section-y grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <span className="font-mono text-xs text-[#2FB7AE]">لماذا جلف نكست</span>
            <h2 id="why-title" className="h2 text-white">لماذا تختارنا الفرق.</h2>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {[
              ["شريك واحد", "التصميم والبناء والتشغيل بعقد واحد وفريق واحد."],
              ["العربية أولًا", "فرق ثنائية اللغة وذكاء اصطناعي مضبوط على اللهجة الخليجية."],
              ["البيانات في الخليج", "استضافة في الإمارات أو السعودية، أو في مقرك."],
              ["عدم الإفصاح وحماية الملكية الفكرية", "معيار ثابت في كل تعاون."],
              ["إعداد سريع", "فريق محدد يبدأ بسرعة ويتعلم طبيعة عملك."],
              ["تعاون مرن", "تكلفة ثابتة، أو الوقت والمواد، أو فرق مخصصة، أو الدعم."],
            ].map(([t, d]) => (
              <li key={t} data-reveal className="flex flex-col gap-1.5 border-t border-white/15 pt-5">
                <h3 className="font-display text-lg font-semibold text-white">{t}</h3>
                <p className="text-[15px] leading-6 text-white/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* National agendas */}
      <section aria-labelledby="agendas-title" className="container-x section-y flex flex-col gap-10">
        <SectionHead eyebrow="متوافقون مع الأجندات الوطنية" title={<span id="agendas-title">نبني نحو أهداف المنطقة.</span>} />
        <ul className="grid gap-4 md:grid-cols-2">
          {agendas.map((a) => (
            <li key={a.t} data-reveal className="flex flex-col gap-2 border-t border-line pt-6">
              <h3 className="font-display text-xl font-semibold text-fg">{a.t}</h3>
              <p className="text-[15px] leading-6 text-muted">{a.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Leadership teaser */}
      <section aria-labelledby="leaders-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-12">
          <SectionHead eyebrow="القيادة" title={<span id="leaders-title">الفريق وراء جلف نكست.</span>} aside={<TextLink href="/ar/about/leadership">تعرّف على فريقنا القيادي</TextLink>} />
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1fr_1fr_1fr_1.3fr]">
            {leaders.map((l) => (
              <li key={l.id} data-reveal>
                <Link href="/ar/about/leadership" className="group flex flex-col gap-3">
                  <Portrait l={l} locale="ar" sizes="(min-width:1024px) 18vw, 50vw" />
                  <span className="font-display text-lg font-semibold text-fg group-hover:text-accent">{leaderHeading(l, "ar")}</span>
                  {(leaderSub(l, "ar") || leaderLocation(l, "ar")) && <span className="-mt-2 text-sm text-muted">{leaderSub(l, "ar") ?? leaderLocation(l, "ar")}</span>}
                </Link>
              </li>
            ))}
            <li data-reveal className="col-span-2 lg:col-span-1">
              <Link href="/ar/careers" className="group flex h-full min-h-[300px] flex-col justify-between rounded-sm bg-navy-900 p-7 text-white transition-colors hover:bg-navy-700">
                <span className="font-mono text-[11px] text-[#2FB7AE]">الوظائف</span>
                <span className="flex flex-col gap-4">
                  <span className="font-display text-[26px] leading-[34px] font-semibold">ابنِ معنا منصات الخليج القادمة.</span>
                  <span className="inline-flex items-center gap-2 text-[15px] font-semibold">اطّلع على الوظائف المتاحة <ArrowRight aria-hidden className="size-4 transition-transform duration-300 rtl:-scale-x-100 group-hover:-translate-x-1" /></span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Follow us */}
      <section aria-labelledby="follow-title" className="container-x flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <h2 id="follow-title" className="font-display text-2xl font-semibold text-fg">تابع جلف نكست ديجيتال</h2>
          <p className="text-[15px] text-muted">أخبار ودراسات حالة ورؤى من فريقنا.</p>
        </div>
        <Socials locale="ar" />
      </section>
    </>
  );
}
