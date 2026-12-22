import { HeroPhoto } from "@/components/HeroPhoto";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, sectors } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow } from "@/components/ui";

export const metadata = pageMeta({
  title: "Industries We Serve in the UAE and KSA",
  description:
    "AI, software, cloud and security for Gulf banking, government, real estate, healthcare, retail, hospitality and logistics, built for each sector's rules.",
  path: "/industries",
});

import { profiles } from "@/content/industries";

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Industries", item: `${site.url}/industries` },
  ],
};

const listLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries served by GulfNext Digital",
  itemListElement: sectors.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${site.url}/industries/${s.id}` })),
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={listLd} />

      {/* Hero + index */}
      <section aria-labelledby="ind-title" className="relative isolate overflow-hidden on-photo flex min-h-[520px] flex-col justify-end lg:min-h-[600px]  lg: pt-36  lg:pt-[170px] lg:pb-[120px]">
        <HeroPhoto src="/img/home-cta-riyadh.webp" position="50% 50%" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[460px_1fr] lg:gap-[64px] xl:gap-[88px]">
          <div className="flex flex-col gap-7">
            <Eyebrow>INDUSTRIES</Eyebrow>
            <h1 id="ind-title" data-reveal className="h1 text-fg">Built for regulated Gulf sectors.</h1>
            <p data-reveal className="text-lg leading-7 text-muted">Seven sectors, each with its own rules, systems and customers. Pick yours to see the problems we solve and the services that fit.</p>
          </div>
          <nav aria-label="Sectors">
            <ul className="border-t border-line">
              {sectors.map((s) => (
                <li key={s.id} data-reveal className="border-b border-line">
                  <Link href={`/industries/${s.id}`} className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-surface/40">
                    <span className="font-display text-[30px] leading-tight font-bold tracking-[-0.03em] text-fg transition-colors duration-300 group-hover:text-accent md:text-[44px]">
                      {s.name}
                    </span>
                    <span className="flex shrink-0 items-center text-muted transition-colors group-hover:text-accent">
                      <ArrowRight aria-hidden className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Sector profiles */}
      {sectors.map((s, i) => {
        const p = profiles[s.id];
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={clsx("section-y scroll-mt-24 border-t border-line", i % 2 === 0 ? "bg-sand-100" : "bg-bg")}>
            <div className="container-x flex flex-col gap-10 lg:gap-14">
              <Link href={`/industries/${s.id}`} className="group relative block aspect-[4/3] overflow-hidden rounded-sm bg-navy-900 md:aspect-[21/9]">
                <Image src={p.scene.src} alt={p.scene.alt} fill sizes="100vw" className="object-cover transition-transform duration-[2400ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,color-mix(in_oklab,var(--navy-900)_80%,transparent)_100%)]" />
                <h2 id={`${s.id}-title`} className="h2 absolute bottom-0 start-0 p-6 text-white md:p-10 lg:p-12">{s.name}</h2>
              </Link>
              <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
                <div data-reveal className="flex flex-col gap-6">
                  <p className="text-lg leading-8 text-fg">{p.intro}</p>
                  <Link href={`/industries/${s.id}`} className="inline-flex w-fit items-center gap-2 text-[15px] font-semibold text-accent hover:underline">
                    Explore {s.name.toLowerCase()} <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
                  </Link>
                </div>
                <div data-reveal className="flex flex-col gap-8">
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-base font-semibold text-fg">Problems we solve</h3>
                    <ul className="border-t border-line">
                      {p.problems.map((t) => (
                        <li key={t} className="border-b border-line py-3 text-[15px] leading-6 text-body">{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-base font-semibold text-fg">Services and platforms</h3>
                    <ul className="flex flex-wrap gap-2.5">
                      {p.fit.map((f) => (
                        <li key={f.href}>
                          <Link href={f.href} className="inline-flex rounded-sm border border-line-strong px-3 py-2.5 text-[13px] text-fg transition-colors hover:border-primary hover:text-accent">{f.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Closing CTA */}
      <section aria-labelledby="ind-cta" className="bg-navy-900 py-20 lg:py-24">
        <div className="container-x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-[640px] flex-col gap-3">
            <h2 id="ind-cta" className="h2 text-white">Working in one of these sectors?</h2>
            <p className="text-base leading-7 text-white/80">Tell us what you need. A senior person replies within one working day.</p>
          </div>
          <Button href="/contact?intent=project">Start a project</Button>
        </div>
      </section>
    </>
  );
}
