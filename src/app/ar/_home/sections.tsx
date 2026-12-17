import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Languages, Server, Activity } from "lucide-react";
import { Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { Portrait } from "@/components/LeaderCard";
import { leaders, leaderHeading, leaderSub, leaderLocation } from "@/content/leaders";
import { platforms, practices, sectors } from "@/lib/site";
import { arDesc, arNames, L } from "@/lib/i18n";
import { FaqList } from "@/components/FaqList";
import { HomeContactForm } from "@/app/(site)/_home/HomeContactForm";

/* ───────── Proof strip ───────── */
export function Stats() {
  const stats = [
    { v: "5", count: 5, label: "ممارسات: البرمجيات والذكاء الاصطناعي والسحابة والأمن والفرق المخصصة" },
    { v: "3", count: 3, label: "منصات ذكاء اصطناعي خاصة بنا: جويا وبزنس برين وبيتو" },
    { v: "AR / EN", label: "العربية أولًا، وتنفيذ بلغتين" },
    { v: "الخليج", label: "بياناتك مستضافة في الإمارات أو السعودية", accent: true },
  ];
  return (
    <section aria-label="جلف نكست ديجيتال في لمحة" className="border-b border-line">
      <ul className="container-x grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} data-reveal className="flex flex-col gap-2 border-s border-line-strong ps-6">
            <span className={`font-display text-[36px] leading-[44px] font-semibold md:text-[48px] md:leading-[58px] ${s.accent ? "text-highlight" : "text-fg"}`}
              {...(s.count ? { "data-count": s.count } : {})}>{s.v}</span>
            <span className="text-[15px] leading-6 text-muted">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── The practices ───────── */
const practiceCards: Record<string, { desc: string; img: string; alt: string }> = {
  software: { desc: "أنظمة ويب وجوال ومؤسسات، جاهزة للعربية من اليمين إلى اليسار.", img: "/img/svc-code.webp", alt: "شيفرة برمجية لتطبيق ويب ثنائي اللغة على شاشة" },
  ai: { desc: "وكلاء ذكاء اصطناعي بالعربية وبشر رقميون وأتمتة.", img: "/img/svc-ai-chip.webp", alt: "رسم توضيحي لشريحة معالج ذكاء اصطناعي" },
  cloud: { desc: "ترحيل واستضافة في مناطق الإمارات والسعودية.", img: "/img/svc-cloud.webp", alt: "رسم توضيحي لبنية سحابية في مركز بيانات" },
  security: { desc: "اختبار ومراقبة وامتثال لقوانين حماية البيانات الشخصية.", img: "/img/svc-shield.webp", alt: "رسم توضيحي لدرع أمني رقمي" },
  teams: { desc: "مهندسون ومديرو مشاريع ومصممو واجهات ومتخصصو بيانات.", img: "/img/svc-teams-glass.webp", alt: "أيقونة زجاجية لثلاثة أشخاص يقفون معًا كفريق" },
};

export function Services() {
  return (
    <section aria-labelledby="services-title" className="container-x section-y relative flex flex-col gap-14">
      <SectionHead eyebrow="ماذا نقدم" title={<span id="services-title">خمس ممارسات. شريك واحد.</span>}
        aside={<p className="text-[17px] leading-7">نصمم نظامك ونبنيه ثم نشغّله لك. <TextLink href={L("/services", "ar")}>جميع الخدمات</TextLink></p>} />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {practices.map((p, i) => {
          const c = practiceCards[p.id];
          return (
            <li key={p.id} data-reveal>
              <Link href={L(`/services#${p.id}`, "ar")} className="group flex h-full flex-col gap-4 rounded-sm border border-line bg-surface p-6 transition-colors hover:border-accent">
                <div className="relative h-[180px] overflow-hidden rounded-sm bg-navy-900">
                  <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 20vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">0{i + 1}</span>
                <h3 className="font-display text-xl leading-7 font-semibold text-fg">{arNames[p.id] ?? p.name}</h3>
                <p className="text-[15px] leading-6 text-muted">{c.desc}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────── Our platforms ───────── */
export function Platforms() {
  return (
    <section id="platforms" aria-labelledby="plat-title" className="scroll-mt-28 bg-navy-900 text-white">
      <div className="container-x section-y flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-5">
            <span className="text-xs font-semibold text-[#2FB7AE]">منصاتنا</span>
            <h2 id="plat-title" className="h2 text-white">منتجات نبنيها ونشغّلها.</h2>
          </div>
          <p className="max-w-[380px] text-[17px] leading-7 text-white/75">ثلاث منصات ذكاء اصطناعي، صُنعت في الخليج للأعمال التي تضع العربية أولًا.</p>
        </div>
        <ul className="grid gap-4 lg:grid-cols-3">
          {platforms.map((p) => {
            const name = arNames[p.name] ?? p.name;
            return (
              <li key={p.name} data-reveal>
                <Link href={L(p.href, "ar")} className="group flex h-full items-center gap-5 rounded-sm border border-white/15 bg-navy-700 p-6 transition-colors hover:border-[#2FB7AE]">
                  <Image src={p.logo} alt={`شعار ${name}`} width={56} height={56} className="size-14 shrink-0 rounded-sm" />
                  <span className="flex flex-1 flex-col gap-1">
                    <h3 className="font-display text-xl leading-7 font-semibold text-white">{name}</h3>
                    <span className="text-sm leading-6 text-white/75">{arDesc[p.name] ?? p.desc}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 shrink-0 text-[#2FB7AE] transition-transform duration-300 rtl:-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Selected work ───────── */
const cases = [
  { tag: "الخدمات اللوجستية · الإمارات · السحابة + الذكاء الاصطناعي", title: "مشغّل لوجستي إماراتي خفّض وقت تخطيط الإرسال بالتوجيه الذكي", result: "أسرع بنسبة 38%", img: "/img/case-port.webp", href: "/ar/case-studies/ai-dispatch-routing-uae", alt: "ميناء حاويات عند الغسق، حيث يعمل نظام توجيه الإرسال" },
  { tag: "البنوك · السعودية · الأمن", title: "بنك سعودي وائم شبكة فروعه مع نظام حماية البيانات الشخصية في المملكة", img: "/img/case-bank.webp", alt: "مبنى المقر الرئيسي لبنك" },
  { tag: "التجزئة · الخليج · البرمجيات", title: "متجر تجزئة خليجي أطلق منصة تجارة إلكترونية ثنائية اللغة", img: "/img/case-retail.webp", alt: "مساحة داخلية لمتجر تجزئة حديث" },
];

export function CaseStudies() {
  return (
    <section aria-labelledby="cases-title" className="container-x section-y flex flex-col gap-12">
      <SectionHead eyebrow="أعمال مختارة" title={<span id="cases-title">نتائج، لا عروض تقديمية.</span>} aside={<TextLink href={L("/case-studies", "ar")}>جميع دراسات الحالة</TextLink>} />
      <ul className="grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        {cases.map((c, i) => {
          const body = (
            <>
              <div className="relative h-[260px] overflow-hidden rounded-sm md:h-[320px]">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <span className="text-xs text-muted">{c.tag}</span>
              <h3 className="font-display text-[22px] leading-[32px] font-semibold text-fg transition-colors group-hover:text-accent">{c.title}</h3>
              {c.result ? <span className="font-display text-[34px] leading-[44px] font-semibold text-highlight">{c.result}</span>
                : <span className="text-sm text-muted">دراسة الحالة الكاملة قريبًا</span>}
            </>
          );
          return (
            <li key={c.title} data-reveal className={i === 0 ? "md:col-span-2 lg:col-span-1" : ""}>
              {c.href ? <Link href={c.href} className="group flex flex-col gap-4">{body}</Link> : <div className="flex flex-col gap-4">{body}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────── Industries ───────── */
const sectorImg: Record<string, string> = {
  banking: "/img/case-bank.webp", government: "/img/ind-government.webp", "real-estate": "/img/ind-real-estate.webp",
  healthcare: "/img/ind-healthcare.webp", retail: "/img/ind-retail.webp", hospitality: "/img/ind-hospitality.webp", logistics: "/img/case-port.webp",
};

export function Industries() {
  return (
    <section aria-labelledby="ind-title" className="bg-sand-100">
      <div className="container-x section-y flex flex-col gap-12">
        <SectionHead eyebrow="القطاعات" title={<span id="ind-title">مصمم لقطاعك.</span>} aside={<TextLink href={L("/industries", "ar")}>جميع القطاعات</TextLink>} />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
          {sectors.map((s) => {
            const name = arNames[s.id] ?? s.name;
            return (
              <li key={s.id} data-reveal>
                <Link href={L(`/industries/${s.id}`, "ar")} className="group relative flex h-[220px] flex-col justify-end overflow-hidden rounded-sm p-4 lg:h-[300px]">
                  <Image src={sectorImg[s.id]} alt={`${name} في الخليج`} fill sizes="(min-width:1024px) 14vw, (min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_0%,transparent)_35%,color-mix(in_oklab,var(--navy-900)_90%,transparent)_100%)]" />
                  <h3 className="relative font-display text-lg leading-7 font-semibold text-white">{name}</h3>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Why GulfNext ───────── */
const pillars = [
  { Icon: Languages, title: "العربية أولًا", desc: "فرق ثنائية اللغة، وواجهات جاهزة للكتابة من اليمين إلى اليسار، وذكاء اصطناعي مضبوط على اللهجة الخليجية وعلى الإنجليزية." },
  { Icon: Server, title: "بياناتك تبقى في الخليج", desc: "نستضيف في مناطق السحابة في الإمارات أو السعودية، أو على خوادمك، بما يتوافق مع قوانين حماية البيانات الشخصية في البلدين." },
  { Icon: Activity, title: "نشغّل ما نبنيه", desc: "بعد الإطلاق نشغّل أنظمتك ونراقبها ونحسّنها، وفق اتفاقية خدمة واضحة." },
];
const extras = [
  { title: "كيف نتعاون", items: ["مشاريع بتكلفة ثابتة", "الوقت والمواد", "فرق مخصصة", "الصيانة والدعم (AMC)"] },
  { title: "آمن افتراضيًا", items: ["استضافة داخل المنطقة أو في مقرك", "تشفير ودخول موحد وسجلات تدقيق", "اتفاقيات عدم الإفصاح وحماية الملكية الفكرية كمعيار", "إعداد سريع لفريقك"] },
];

export function WhyGulfNext() {
  return (
    <section id="why-gulfnext" aria-labelledby="why-title" className="relative scroll-mt-28 overflow-hidden bg-navy-900 text-white">
      <Image src="/img/home-manifesto-dunes.webp" alt="" fill sizes="100vw" data-parallax="0.1" className="scale-110 object-cover opacity-60" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_90%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_45%,color-mix(in_oklab,var(--navy-900)_95%,transparent)_100%)]" />
      <div className="container-x section-y relative flex flex-col gap-14">
        <div className="flex flex-col gap-5">
          <span className="text-xs font-semibold text-[#2FB7AE]">لماذا جلف نكست</span>
          <h2 id="why-title" className="h2 max-w-[820px] text-white">شريك واحد، في المنطقة، وبلغتك.</h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ Icon, title, desc }) => (
            <li key={title} data-reveal className="flex flex-col gap-4 rounded-sm border border-white/15 bg-navy-700/70 p-7 backdrop-blur-md">
              <Icon aria-hidden strokeWidth={1.6} className="size-7 text-[#2FB7AE]" />
              <h3 className="font-display text-[22px] leading-8 font-semibold text-white">{title}</h3>
              <p className="text-[15px] leading-6 text-white/75">{desc}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-4 md:grid-cols-2">
          {extras.map((e) => (
            <div key={e.title} data-reveal className="flex flex-col gap-4 border-t border-white/15 pt-6">
              <h3 className="font-display text-lg font-semibold text-white">{e.title}</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {e.items.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[15px] text-white/85"><Check aria-hidden className="size-4 shrink-0 text-[#2FB7AE]" />{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Leadership teaser ───────── */
export function LeadershipTeaser() {
  return (
    <section aria-labelledby="lead-title" className="container-x section-y flex flex-col gap-12">
      <SectionHead eyebrow="القيادة" title={<span id="lead-title">الفريق وراء جلف نكست.</span>} aside={<TextLink href={L("/about/leadership", "ar")}>تعرّف على فريقنا القيادي</TextLink>} />
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {leaders.map((l) => {
          const sub = leaderSub(l, "ar") ?? leaderLocation(l, "ar");
          return (
            <li key={l.id} data-reveal>
              <Link href={L("/about/leadership", "ar")} className="group flex flex-col gap-3">
                <Portrait l={l} locale="ar" sizes="(min-width:1024px) 25vw, 50vw" />
                <span className="font-display text-lg font-semibold text-fg transition-colors group-hover:text-accent">{leaderHeading(l, "ar")}</span>
                {sub && <span className="-mt-2 text-sm text-muted">{sub}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────── FAQ ───────── */
export const faqs = [
  { q: "ماذا تقدم جلف نكست ديجيتال؟", a: "نصمم ونبني ونشغّل البرمجيات والذكاء الاصطناعي والأتمتة والسحابة والأمن السيبراني للمؤسسات والجهات الحكومية في الإمارات والسعودية. كما نطوّر ثلاث منصات ذكاء اصطناعي: جويا وبزنس برين وبيتو." },
  { q: "أين مقركم ومع من تعملون؟", a: "نعمل من دبي والرياض مع المؤسسات والجهات الحكومية في الإمارات والسعودية ودول الخليج الأخرى." },
  { q: "هل تُستضاف بياناتنا داخل الإمارات أو السعودية؟", a: "نعم. نستضيف في مناطق السحابة في الإمارات أو السعودية، أو على خوادمك، لتبقى بياناتك في الخليج وتتوافق مع قوانين حماية البيانات الشخصية في البلدين." },
  { q: "كيف تعمل نماذج التعاون والتسعير؟", a: "اختر مشروعًا بتكلفة ثابتة، أو الوقت والمواد، أو فريقًا مخصصًا، أو الصيانة والدعم. نحدد نطاق كل منها معك ونرسل عرض سعر واضحًا قبل بدء العمل." },
  { q: "هل تعملون باللغة العربية؟", a: "نعم. فرقنا ثنائية اللغة، وواجهاتنا جاهزة للكتابة من اليمين إلى اليسار، وذكاؤنا الاصطناعي مضبوط على اللهجة الخليجية وعلى الإنجليزية." },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-sand-100">
      <div className="container-x section-y flex flex-col gap-12 lg:flex-row lg:gap-20">
        <div data-reveal className="flex shrink-0 flex-col gap-5 lg:w-[440px]">
          <Eyebrow>الأسئلة الشائعة</Eyebrow>
          <h2 id="faq-title" className="h2 text-fg">أسئلة متكررة.</h2>
        </div>
        <FaqList items={faqs} />
      </div>
    </section>
  );
}

/* ───────── Closing CTA ───────── */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy-900">
      <Image src="/img/home-cta-riyadh.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-[linear-gradient(270deg,color-mix(in_oklab,var(--navy-900)_95%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_80%,transparent)_55%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_100%)]" />
      <div className="container-x section-y relative grid items-start gap-12 lg:grid-cols-[1fr_520px]">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold text-[#2FB7AE]">تحدث إلينا</span>
          <h2 id="cta-title" data-reveal className="h2 text-white">أخبرنا بما تريد بناءه.</h2>
          <p className="max-w-[440px] text-[17px] leading-7 text-white/80">يرد عليك أحد كبار فريقنا خلال يوم عمل واحد.</p>
        </div>
        <HomeContactForm />
      </div>
    </section>
  );
}
