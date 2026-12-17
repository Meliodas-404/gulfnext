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
  const total = String(sectors.length).padStart(2, "0");
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={listLd} />

      {/* Hero + index */}
      <section aria-labelledby="ind-title" className="relative overflow-hidden pt-36 pb-24 lg:pt-[170px] lg:pb-[120px]">
        <div className="container-x relative grid gap-14 lg:grid-cols-[460px_1fr] lg:gap-[64px] xl:gap-[88px]">
          <div className="flex flex-col gap-7">
            <Eyebrow>INDUSTRIES</Eyebrow>
            <h1 id="ind-title" data-reveal className="h1 text-fg">Built for regulated Gulf sectors.</h1>
            <p data-reveal className="text-lg leading-7 text-muted">Seven sectors, each with its own regulators, systems and customers. Pick yours to see the problems we solve and the services that fit.</p>
          </div>
          <nav aria-label="Sectors">
            <ul className="border-t border-line">
              {sectors.map((s) => (
                <li key={s.id} data-reveal className="border-b border-line">
                  <Link href={`/industries/${s.id}`} className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-surface/40">
                    <span className="font-display text-[30px] leading-tight font-bold tracking-[-0.03em] text-fg transition-colors duration-300 group-hover:text-accent md:text-[44px]">
                      {s.name}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted transition-colors group-hover:text-accent md:text-xs">
                      {profiles[s.id].reg && <span className="hidden sm:inline">{profiles[s.id].reg}</span>}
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
            <div className={clsx("container-x grid gap-4 lg:grid-cols-[480px_1fr]", i % 2 === 1 && "lg:grid-cols-[1fr_480px]")}>
              <div data-reveal className={clsx("group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-sm border border-line p-8 lg:min-h-[520px] lg:p-10", i % 2 === 1 && "lg:order-2")}>
                <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 480px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_20%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_0%,transparent)_40%,color-mix(in_oklab,var(--navy-900)_85%,transparent)_100%)]" />
                <span className="relative w-fit rounded-sm border border-white/30 bg-[color-mix(in_oklab,var(--navy-900)_60%,transparent)] px-3 py-2 font-mono text-[11px] tracking-[0.16em] text-white">SECTOR {String(i + 1).padStart(2, "0")} / {total}</span>
                <div className="relative flex flex-col gap-2">
                  <h2 id={`${s.id}-title`} className="h2 text-white">{s.name}</h2>
                  {p.reg && <p className="text-sm text-white/85">{p.reg}</p>}
                </div>
              </div>
              <div className="flex flex-col rounded-sm border border-line bg-surface">
                <p data-reveal className="border-b border-line p-8 text-lg leading-7 text-fg">{p.intro}</p>
                <div data-reveal className="flex flex-col gap-4 border-b border-line p-8">
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted">PROBLEMS WE SOLVE</h3>
                  <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {p.problems.map((t) => (
                      <li key={t} className="flex gap-2 text-[15px] leading-6 text-body"><span aria-hidden className="text-accent">›</span>{t}</li>
                    ))}
                  </ul>
                </div>
                <div data-reveal className="flex flex-1 flex-col gap-5 p-8">
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted">SERVICES AND PLATFORMS</h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {p.fit.map((f) => (
                      <li key={f.href}>
                        <Link href={f.href} className="inline-flex rounded-sm border border-line-strong px-3 py-2.5 text-[13px] text-fg transition-colors hover:border-primary hover:text-accent">{f.label}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/industries/${s.id}`} className="mt-auto inline-flex w-fit items-center gap-2 pt-2 text-[15px] font-semibold text-accent hover:underline">
                    Explore {s.name.toLowerCase()} <ArrowRight aria-hidden className="size-4" />
                  </Link>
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
