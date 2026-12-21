import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { crumbs, pageMeta } from "@/lib/seo";
import { sectors, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow } from "@/components/ui";
import { FaqList } from "@/components/FaqList";
import { profiles, type SectorId } from "@/content/industries";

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
  const title = `${s.name} Technology, UAE and KSA`;
  const tails = [" Arabic first AI, software, cloud and security from GulfNext Digital.", " Arabic first AI, software and cloud from GulfNext Digital.", " AI, software and cloud from GulfNext Digital.", " Built by GulfNext Digital.", ""];
  const description = tails.map((t) => p.intro + t).find((d) => d.length <= 160) ?? p.intro;
  return pageMeta({ title, description, path: `/industries/${s.id}`, eyebrow: `Industry · ${s.name}` });
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const s = sectorOf(slug);
  if (!s) notFound();
  const p = profiles[s.id as SectorId];
  const others = sectors.filter((x) => x.id !== s.id);
  const services = p.fit.filter((f) => f.href.startsWith("/services"));
  const platforms = p.fit.filter((f) => f.href.startsWith("/platforms"));

  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const serviceLd = {
    "@context": "https://schema.org", "@type": "Service", name: `Technology for ${s.name}`, description: p.intro,
    provider: { "@id": `${site.url}/#org` }, areaServed: ["AE", "SA"], audience: { "@type": "BusinessAudience", name: s.name }, url: `${site.url}/industries/${s.id}`,
  };

  return (
    <>
      <JsonLd data={crumbs([["Industries", "/industries"], [s.name, `/industries/${s.id}`]])} />
      <JsonLd data={faqLd} />
      <JsonLd data={serviceLd} />

      {/* Hero */}
      <section aria-labelledby="sector-title" className="relative flex min-h-[620px] items-end overflow-hidden bg-navy-900 pt-40 pb-16 lg:min-h-[720px] lg:pb-20">
        <Image src={p.scene.src} alt={p.scene.alt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-900)_92%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_50%,color-mix(in_oklab,var(--navy-900)_15%,transparent)_100%)] max-md:bg-[color-mix(in_oklab,var(--navy-900)_75%,transparent)]" />
        <div className="container-x relative flex flex-col gap-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/70">
            <Link href="/industries" className="hover:text-white">Industries</Link><span aria-hidden>/</span><span className="text-[#43B2E5]">{s.name}</span>
          </nav>
          <h1 id="sector-title" data-reveal className="h1 max-w-[880px] text-white">{p.headline}</h1>
          <p data-reveal className="max-w-[600px] text-lg leading-[30px] text-white/85">{p.intro}</p>
          <div data-reveal className="flex flex-wrap items-center gap-3">
            <Button href={`/contact?intent=project`}>Talk to us</Button>
            {p.caseStudy && <Button href={p.caseStudy} variant="ghost" icon="none">Read the case study</Button>}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section aria-labelledby="problems-title" className="container-x section-y grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div data-reveal className="flex flex-col gap-5">
          <Eyebrow>THE CHALLENGE</Eyebrow>
          <h2 id="problems-title" className="h2 text-fg">What slows {s.name.toLowerCase()} teams down.</h2>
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
      <section aria-labelledby="solutions-title" className="bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col gap-12">
          <div className="flex flex-col gap-5">
            <h2 id="solutions-title" className="h2 max-w-[760px] text-white">How GulfNext helps {s.name.toLowerCase()}.</h2>
          </div>
          <div data-reveal className="group relative aspect-[16/9] overflow-hidden rounded-sm md:aspect-[21/8]">
            <div data-drift className="absolute -inset-y-[10%] inset-x-0"><Image src={`/img/solve-${s.id}.webp`} alt="" fill sizes="100vw" className="object-cover transition-transform duration-[2400ms] ease-out group-hover:scale-[1.04]" /></div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,58,0.55)_0%,transparent_60%)] rtl:bg-[linear-gradient(270deg,rgba(11,31,58,0.55)_0%,transparent_60%)]" />
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {p.solutions.map((x) => (
              <li key={x.t} data-reveal className="group flex flex-col gap-3 rounded-sm border border-white/15 bg-navy-700 p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-[#43B2E5]/60 hover:bg-navy-700/70">
                <Check aria-hidden className="size-5 text-[#43B2E5]" />
                <h3 className="font-display text-xl font-semibold text-white">{x.t}</h3>
                <p className="text-[15px] leading-6 text-white/75">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services and platforms */}
      <section aria-labelledby="fit-title" className="container-x section-y grid gap-10 lg:grid-cols-2">
        <div data-reveal className="flex flex-col gap-5">
          <Eyebrow>SERVICES AND PLATFORMS</Eyebrow>
          <h2 id="fit-title" className="h2 text-fg">What we use.</h2>
          <figure className={`relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-sm ${p.product.contain ? "bg-sand-100" : "bg-navy-900"}`}>
            <Image src={p.product.src} alt={p.product.alt} fill sizes="(min-width:1024px) 560px, 100vw" className={p.product.contain ? "object-contain object-top p-4" : "object-cover"} />
          </figure>
        </div>
        <div className="flex flex-col justify-end gap-8">
          {[["Services", services], ["Our platforms", platforms]].filter(([, l]) => (l as typeof services).length).map(([label, list]) => (
            <div key={label as string} className="flex flex-col gap-3">
              <h3 className="font-display text-base font-semibold text-fg">{label as string}</h3>
              <ul className="flex flex-wrap gap-2">
                {(list as typeof services).map((f) => (
                  <li key={f.href}>
                    <Link href={f.href} className="group inline-flex items-center gap-2 rounded-sm border border-line-strong px-4 py-2.5 text-[15px] text-fg transition-colors hover:border-accent hover:text-accent">
                      {f.label}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="sfaq-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div data-reveal className="flex shrink-0 flex-col gap-5 lg:w-[440px]">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="sfaq-title" className="h2 text-fg">{s.name} questions.</h2>
          </div>
          <FaqList items={p.faqs} />
        </div>
      </section>

      {/* Other industries */}
      <section aria-labelledby="others-title" className="container-x section-y flex flex-col gap-8">
        <h2 id="others-title" className="font-display text-2xl font-semibold text-fg">Other industries</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {others.map((o) => (
            <li key={o.id}>
              <Link href={`/industries/${o.id}`} className="group relative flex h-[160px] items-end overflow-hidden rounded-sm p-4">
                <Image src={profiles[o.id as SectorId].scene.src} alt="" fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,color-mix(in_oklab,var(--navy-900)_90%,transparent)_100%)]" />
                <span className="relative font-display text-[17px] font-semibold text-white">{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section aria-labelledby="scta-title" className="bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="scta-title" className="h2 max-w-[640px] text-white">Planning a {s.name.toLowerCase()} project?</h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact?intent=project">Talk to us</Button>
            <Button href="/industries" variant="ghost" icon="none">All industries</Button>
          </div>
        </div>
      </section>
    </>
  );
}
