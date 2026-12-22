import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui";
import { TechIcon } from "@/components/TechIcon";
import { FaqList } from "@/components/FaqList";
import { platforms, practices, sectors } from "@/lib/site";
import { L, arDesc, arNames } from "@/lib/i18n";
import type { ServiceId, ServicePage } from "@/content/services";

const t = {
  en: { crumb: "Services", talk: "Scope a project", models: "Engagement models", delivers: "What we deliver", capTitle: "Capabilities", process: "How we work", tech: "Technology we use", products: "Our products that fit", industries: "Industries we serve", faq: "Questions", cta: "Let's scope it together.", ctaLead: "Tell us what you need. A senior person replies within one working day.", others: "Other services", steps: [["Discover", "A short call to map your goals and constraints."], ["Pilot", "A working pilot on your own content, in Arabic and English."], ["Deploy", "In region cloud or on premise, integrated with your systems."], ["Scale", "Ongoing support, tuning and new use cases."]] },
  ar: { crumb: "الخدمات", talk: "حدد نطاق مشروعك", models: "نماذج التعاون", delivers: "ما نقدمه", capTitle: "القدرات", process: "كيف نعمل", tech: "التقنيات التي نستخدمها", products: "منتجاتنا المناسبة", industries: "القطاعات التي نخدمها", faq: "أسئلة", cta: "لنحدد النطاق معاً.", ctaLead: "أخبرنا بما تحتاجه. يرد عليك شخص من الإدارة خلال يوم عمل واحد.", others: "خدمات أخرى", steps: [["الاستكشاف", "مكالمة قصيرة لتحديد أهدافك وقيودك."], ["التجربة", "تجربة عاملة على محتواك بالعربية والإنجليزية."], ["النشر", "سحابة داخل المنطقة أو في مقرك، متكاملة مع أنظمتك."], ["التوسع", "دعم مستمر وتحسين وحالات استخدام جديدة."]] },
};
const stepImg = ["/img/step-discover.webp", "/img/step-pilot.webp", "/img/step-deploy.webp", "/img/step-scale.webp"];

export function ServiceDetail({ id, s, locale }: { id: ServiceId; s: ServicePage; locale: "en" | "ar" }) {
  const c = t[locale];
  const ar = locale === "ar";
  const nm = (k: string, fallback: string) => (ar ? arNames[k] ?? fallback : fallback);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="svc-title" className="relative flex min-h-[620px] items-end overflow-hidden bg-navy-900 pt-40 pb-16 lg:min-h-[720px] lg:pb-20">
        <div data-drift className="absolute -inset-y-[10%] inset-x-0">
          <Image src={`/img/svc-${id}-hero.webp`} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-900)_92%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_50%,color-mix(in_oklab,var(--navy-900)_15%,transparent)_100%)] max-md:bg-[color-mix(in_oklab,var(--navy-900)_75%,transparent)] rtl:bg-[linear-gradient(270deg,color-mix(in_oklab,var(--navy-900)_92%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_50%,color-mix(in_oklab,var(--navy-900)_15%,transparent)_100%)]" />
        <div className="container-x relative flex flex-col gap-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/70">
            <Link href={L("/services", locale)} className="hover:text-white">{c.crumb}</Link><span aria-hidden>/</span><span className="text-[#43B2E5]">{s.name}</span>
          </nav>
          <h1 id="svc-title" className="h1 hero-line max-w-[880px] text-white">{s.title}</h1>
          <p className="hero-rest max-w-[620px] text-lg leading-[30px] text-white/85">{s.lead}</p>
          <div className="hero-rest flex flex-wrap items-center gap-3">
            <Button href={L("/contact?intent=project", locale)}>{c.talk}</Button>
            <Button href={L("/services#engagements", locale)} variant="ghost" icon="none">{c.models}</Button>
          </div>
        </div>
      </section>

      {/* Highlights: alternating photo rows */}
      <section aria-labelledby="svc-delivers" className="container-x section-y flex flex-col gap-16 lg:gap-24">
        <h2 id="svc-delivers" className="h2 text-fg">{c.delivers}</h2>
        {s.highlights.map((h, i) => (
          <div key={h.t} className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div data-reveal className={`relative aspect-[4/3] overflow-hidden rounded-sm shadow-[0_30px_80px_rgba(11,31,58,0.15)] ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={h.img} alt={h.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
              <span className="absolute start-5 top-5 rounded-sm bg-navy-900/80 px-3 py-1.5 font-display text-sm font-semibold text-white backdrop-blur">0{i + 1}</span>
            </div>
            <div data-reveal className="flex flex-col gap-5">
              <h3 className="font-display text-[28px] leading-9 font-semibold text-fg md:text-[34px] md:leading-[42px]">{h.t}</h3>
              <p className="text-[17px] leading-7 text-muted">{h.d}</p>
              <ul className="flex flex-col gap-3 border-t border-line pt-5">
                {h.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[16px] leading-6 text-fg">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/12 text-accent"><Check aria-hidden className="size-3.5" strokeWidth={2.5} /></span>{p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Capabilities */}
      <section aria-labelledby="svc-cap" className="bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col gap-10">
          <h2 id="svc-cap" className="h2 text-white">{c.capTitle}</h2>
          <ul data-rise className="grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-3">
            {s.capabilities.map((x, i) => (
              <li key={x.t} style={{ "--i": i } as React.CSSProperties} className="group flex flex-col gap-3 bg-navy-900 p-7 transition-colors duration-300 hover:bg-[#13294a]">
                <span aria-hidden className="font-display text-[28px] leading-none font-semibold text-[#43B2E5]/50 transition-colors group-hover:text-[#43B2E5]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[20px] leading-7 font-semibold">{x.t}</h3>
                <p className="text-[15px] leading-6 text-white/70">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="svc-process" className="container-x section-y flex flex-col gap-10">
        <h2 id="svc-process" className="h2 text-fg">{c.process}</h2>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {c.steps.map(([title, d], i) => (
            <li key={title} data-reveal className="group flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image src={stepImg[i]} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                <span className="absolute start-4 top-4 rounded-sm bg-navy-900/80 px-2.5 py-1 font-display text-sm font-semibold text-white backdrop-blur">0{i + 1}</span>
              </div>
              <div className="flex flex-col gap-2 border-t-2 border-line pt-4 transition-colors duration-300 group-hover:border-primary">
                <h3 className="font-display text-xl font-bold text-fg">{title}</h3>
                <p className="text-base leading-6 text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Tech + products */}
      <section aria-labelledby="svc-tech" className="bg-surface-2">
        <div className="container-x section-y grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 id="svc-tech" className="font-display text-[28px] leading-9 font-semibold text-fg">{c.tech}</h2>
            <ul className="flex flex-wrap gap-2.5">
              {s.tech.map((x) => <li key={x} className="flex items-center gap-2.5 rounded-sm border border-line bg-bg px-3.5 py-2.5 text-[14px] text-fg shadow-[0_1px_0_rgba(11,31,58,0.04)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary"><TechIcon name={x} light />{x}</li>)}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-[28px] leading-9 font-semibold text-fg">{c.products}</h2>
            <ul className="flex flex-col gap-3">
              {s.products.map((k) => {
                const p = platforms.find((x) => x.href.endsWith(k))!;
                return (
                  <li key={k}>
                    <Link href={L(p.href, locale)} className="group flex items-center gap-4 rounded-sm border border-line bg-bg p-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary">
                      <Image src={p.logo} alt="" width={52} height={52} className="size-[52px] rounded-sm transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105" />
                      <span className="flex flex-1 flex-col gap-0.5">
                        <span className="font-display text-[19px] font-semibold text-fg">{ar ? arNames[p.name] ?? p.name : p.name}</span>
                        <span className="text-[14px] leading-5 text-muted">{ar ? arDesc[p.name] ?? p.desc : p.desc}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-5 text-muted transition-colors group-hover:text-accent rtl:-scale-x-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="svc-ind" className="container-x section-y flex flex-col gap-10">
        <h2 id="svc-ind" className="h2 text-fg">{c.industries}</h2>
        <ul data-rise className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {s.industries.map((k, i) => {
            const sec = sectors.find((x) => x.id === k)!;
            return (
              <li key={k} style={{ "--i": i } as React.CSSProperties}>
                <Link href={L(`/industries/${k}`, locale)} className="group relative flex h-[220px] flex-col justify-end overflow-hidden rounded-sm p-5 lg:h-[280px]">
                  <Image src={`/img/tile-${k}.webp`} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,31,58,0.9)_100%)]" />
                  <span className="relative flex items-center gap-2 font-display text-lg font-semibold text-white">{nm(k, sec.name)}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* FAQ */}
      <section aria-labelledby="svc-faq" className="bg-surface-2">
        <div className="container-x section-y grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-20">
          <h2 id="svc-faq" className="h2 text-fg">{c.faq}</h2>
          <FaqList items={s.faqs} />
        </div>
      </section>

      {/* Other services + CTA */}
      <section aria-labelledby="svc-cta" className="bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col gap-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-[640px] flex-col gap-4">
              <h2 id="svc-cta" className="h2 text-white">{c.cta}</h2>
              <p className="text-[17px] leading-7 text-white/75">{c.ctaLead}</p>
            </div>
            <Button href={L("/contact?intent=project", locale)} variant="light">{c.talk}</Button>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium tracking-[0.1em] text-white/55">{c.others}</p>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {practices.filter((p) => p.id !== id).map((p) => (
                <li key={p.id}>
                  <Link href={L(`/services/${p.id}`, locale)} className="group relative flex h-[160px] flex-col justify-end overflow-hidden rounded-sm p-4">
                    <Image src={`/img/svc-${p.id}-hero.webp`} alt="" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover opacity-80 transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                    <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(11,31,58,0.92)_100%)]" />
                    <span className="relative font-display text-[17px] font-semibold">{nm(p.id, p.name)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
