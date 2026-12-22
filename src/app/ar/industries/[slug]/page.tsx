import { HeroPhoto } from "@/components/HeroPhoto";
import { SolutionStory } from "@/components/SolutionStory";
import { BrandFrame } from "@/components/BrandFrame";
import { solutionImages } from "@/content/industryVisuals";
import { platforms as sitePlatforms } from "@/lib/site";
import { arDesc } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { sectors, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow } from "@/components/ui";
import { FaqList } from "@/components/FaqList";
import { type SectorId } from "@/content/industries";
import { profilesAr as profiles } from "@/content/industries.ar";
import { L, arNames } from "@/lib/i18n";

const nm = (id: string) => arNames[id] ?? id;

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.id }));
}

const sectorOf = (slug: string) => sectors.find((s) => s.id === slug);

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = sectorOf(slug);
  if (!s) return {};
  const p = profiles[s.id as SectorId];
  const title = `تقنيات قطاع ${nm(s.id)} في الإمارات والسعودية`;
  const tails = [" ذكاء اصطناعي وبرمجيات وسحابة وأمن بالعربية أولًا من جلف نكست ديجيتال.", " ذكاء اصطناعي وبرمجيات وسحابة من جلف نكست ديجيتال.", " من جلف نكست ديجيتال.", ""];
  const description = tails.map((t) => p.intro + t).find((d) => d.length <= 160) ?? p.intro;
  return pageMeta({ title, description, path: `/industries/${s.id}`, eyebrow: `Industry · ${s.name}`, locale: "ar", enTitle: `${s.name} Technology, UAE and KSA` });
}

export default async function ArIndustryPage({ params }: Params) {
  const { slug } = await params;
  const s = sectorOf(slug);
  if (!s) notFound();
  const p = profiles[s.id as SectorId];
  const others = sectors.filter((x) => x.id !== s.id);
  const services = p.fit.filter((f) => f.href.startsWith("/ar/services"));
  const platforms = p.fit.filter((f) => f.href.startsWith("/ar/platforms"));

  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const serviceLd = {
    "@context": "https://schema.org", "@type": "Service", inLanguage: "ar", name: `تقنيات لقطاع ${nm(s.id)}`, description: p.intro,
    provider: { "@id": `${site.url}/#org` }, areaServed: ["AE", "SA"], audience: { "@type": "BusinessAudience", name: nm(s.id) }, url: `${site.url}/ar/industries/${s.id}`,
  };
  const crumbsLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["الرئيسية", "/ar"], ["القطاعات", "/ar/industries"], [nm(s.id), `/ar/industries/${s.id}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })),
  };

  return (
    <>
      <JsonLd data={crumbsLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={serviceLd} />

      {/* Hero */}
      <section aria-labelledby="sector-title" className="relative flex min-h-[620px] items-end overflow-hidden bg-navy-900 pt-40 pb-16 lg:min-h-[720px] lg:pb-20">
        <Image src={p.scene.src} alt={p.scene.alt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-900)_92%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_50%,color-mix(in_oklab,var(--navy-900)_15%,transparent)_100%)] max-md:bg-[color-mix(in_oklab,var(--navy-900)_75%,transparent)]" />
        <div className="container-x relative flex flex-col gap-6">
          <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-sm text-white/70">
            <Link href={L("/industries", "ar")} className="hover:text-white">القطاعات</Link><span aria-hidden>/</span><span className="text-[#43B2E5]">{nm(s.id)}</span>
          </nav>
          <h1 id="sector-title" data-reveal className="h1 max-w-[880px] text-white">{p.headline}</h1>
          <p data-reveal className="max-w-[600px] text-lg leading-[30px] text-white/85">{p.intro}</p>
          <div data-reveal className="flex flex-wrap items-center gap-3">
            <Button href={L("/contact?intent=project", "ar")}>تحدث إلينا</Button>
            {p.caseStudy && <Button href={p.caseStudy} variant="ghost" icon="none">اقرأ دراسة الحالة</Button>}
          </div>
          <nav aria-label="في هذه الصفحة" className="hero-rest flex flex-wrap gap-2 pt-2">
            <a href="#challenge" className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-[13px] text-white/85 backdrop-blur transition-colors hover:border-[#43B2E5] hover:text-white">التحدي</a>
            <a href="#solutions" className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-[13px] text-white/85 backdrop-blur transition-colors hover:border-[#43B2E5] hover:text-white">كيف نساعد</a>
            <a href="#fit" className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-[13px] text-white/85 backdrop-blur transition-colors hover:border-[#43B2E5] hover:text-white">ما نستخدمه</a>
            <a href="#faq" className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-[13px] text-white/85 backdrop-blur transition-colors hover:border-[#43B2E5] hover:text-white">أسئلة</a>
          </nav>
        </div>
      </section>

      {/* Problems */}
      <section id="challenge" aria-labelledby="problems-title" className="scroll-mt-20 container-x section-y grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div data-reveal className="flex flex-col gap-5">
          <Eyebrow>التحدي</Eyebrow>
          <h2 id="problems-title" className="h2 text-fg">ما الذي يبطئ فرق قطاع {nm(s.id)}.</h2>
          <div className="group relative mt-3 aspect-[4/3] overflow-hidden rounded-sm">
            <Image src={`/img/prob-${s.id}.webp`} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
          </div>
        </div>
        <ul className="grid gap-px self-center border border-line bg-line sm:grid-cols-2">
          {p.problems.map((x) => (
            <li key={x} data-reveal className="group flex flex-col gap-3 bg-bg p-6 transition-colors duration-300 hover:bg-surface-2">
              <span aria-hidden className="font-display text-[28px] leading-none font-semibold text-accent/40 transition-colors group-hover:text-accent">{String(p.problems.indexOf(x) + 1).padStart(2, "0")}</span>
              <p className="text-[17px] leading-7 text-fg">{x}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Solutions */}
      <section id="solutions" aria-labelledby="solutions-title" className="scroll-mt-20 bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col gap-10 lg:gap-4">
          <div className="flex max-w-[760px] flex-col gap-4 lg:pb-6">
            <h2 id="solutions-title" className="h2 text-white">كيف تساعد جلف نكست قطاع {nm(s.id)}.</h2>
            <p className="text-[17px] leading-7 text-white/70">أربع طرق نساعد بها، من مكتب الاستقبال إلى المكاتب الخلفية. مرّر لتتعرف على كل منها.</p>
          </div>
          <SolutionStory items={p.solutions.map((x, i) => ({ ...x, img: solutionImages(s.id as SectorId)[i] }))} />
        </div>
      </section>

      {/* Services and platforms */}
      <section id="fit" aria-labelledby="fit-title" className="container-x section-y scroll-mt-20 flex flex-col gap-10">
        <h2 id="fit-title" className="h2 text-fg">ما نستخدمه.</h2>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div className="flex flex-col gap-8">
            {services.length > 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-base font-semibold text-muted">الخدمات</h3>
                <ul data-rise className="grid gap-3 sm:grid-cols-2">
                  {services.map((f, i) => {
                    const id = f.href.split("/").pop();
                    return (
                      <li key={f.href} style={{ "--i": i } as React.CSSProperties}>
                        <Link href={f.href} className="group relative flex h-[170px] flex-col justify-end overflow-hidden rounded-sm p-5">
                          <Image src={`/img/svc-${id}-hero.webp`} alt="" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,58,0.1)_20%,rgba(11,31,58,0.9)_100%)]" />
                          <span className="relative flex items-center gap-2 font-display text-[18px] font-semibold text-white">{f.label}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" /></span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {platforms.length > 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-base font-semibold text-muted">منصاتنا</h3>
                <ul className="flex flex-col gap-3">
                  {platforms.map((f) => {
                    const p = sitePlatforms.find((x) => f.href.endsWith(x.href))!;
                    return (
                      <li key={f.href}>
                        <Link href={f.href} className="group flex items-center gap-4 rounded-sm border border-line bg-surface-2 p-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary">
                          <Image src={p.logo} alt="" width={52} height={52} className={`size-[52px] ${p.logo.includes("joya") ? "object-contain" : "rounded-sm"} transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105`} />
                          <span className="flex flex-1 flex-col gap-0.5"><span className="font-display text-[18px] font-semibold text-fg">{f.label}</span><span className="text-[14px] leading-5 text-muted">{arDesc[p.name] ?? p.desc}</span></span>
                          <ArrowRight aria-hidden className="size-5 text-muted transition-[transform,color] group-hover:translate-x-1 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
          <div data-reveal><BrandFrame src={p.product.src} alt={p.product.alt} caption={p.product.alt} /></div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="sfaq-title" className="scroll-mt-20 bg-sand-100">
        <div className="container-x section-y flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div data-reveal className="flex shrink-0 flex-col gap-5 lg:w-[440px]">
            <Eyebrow>الأسئلة الشائعة</Eyebrow>
            <h2 id="sfaq-title" className="h2 text-fg">أسئلة حول قطاع {nm(s.id)}.</h2>
          </div>
          <FaqList items={p.faqs} />
        </div>
      </section>

      {/* Other industries */}
      <section aria-labelledby="others-title" className="container-x section-y flex flex-col gap-8">
        <h2 id="others-title" className="font-display text-2xl font-semibold text-fg">قطاعات أخرى</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {others.map((o) => (
            <li key={o.id}>
              <Link href={L(`/industries/${o.id}`, "ar")} className="group relative flex h-[200px] items-end overflow-hidden rounded-sm p-4">
                <Image src={`/img/tile-${o.id}.webp`} alt="" fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,color-mix(in_oklab,var(--navy-900)_90%,transparent)_100%)]" />
                <span className="relative font-display text-[17px] font-semibold text-white">{nm(o.id)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section aria-labelledby="scta-title" className="relative isolate overflow-hidden on-photo text-white">
        <HeroPhoto src={`/img/band-tile-${s.id}.webp`} />
        <div className="container-x section-y flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="scta-title" className="h2 max-w-[640px] text-white">تخطط لمشروع في قطاع {nm(s.id)}؟</h2>
          <div className="flex flex-wrap gap-3">
            <Button href={L("/contact?intent=project", "ar")}>تحدث إلينا</Button>
            <Button href={L("/industries", "ar")} variant="ghost" icon="none">جميع القطاعات</Button>
          </div>
        </div>
      </section>
    </>
  );
}
