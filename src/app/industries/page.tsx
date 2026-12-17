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

type SectorId = (typeof sectors)[number]["id"];
type Fit = { label: string; href: string };

const S = {
  software: { label: "Software development", href: "/services#software" },
  ai: { label: "AI & automation", href: "/services#ai" },
  cloud: { label: "Cloud solutions", href: "/services#cloud" },
  security: { label: "Cybersecurity", href: "/services#security" },
  teams: { label: "Dedicated remote teams", href: "/services#teams" },
  joya: { label: "Joya", href: "/platforms/joya" },
  bb: { label: "Business Brain", href: "/platforms/business-brain" },
  beto: { label: "Beto", href: "/platforms/beto" },
} satisfies Record<string, Fit>;

const profiles: Record<SectorId, { reg?: string; intro: string; problems: string[]; fit: Fit[]; img: string; alt: string; caseStudy?: string }> = {
  banking: {
    reg: "CBUAE · SAMA",
    intro: "Banks need fast Arabic service and digital channels while meeting strict cloud and data rules.",
    problems: ["Keeping customer data in country under CBUAE and SAMA rules", "Slow onboarding from paper based KYC", "Branch queues and repetitive service questions", "Proving security controls to auditors"],
    fit: [S.ai, S.security, S.cloud, S.beto, S.joya],
    img: "/img/industries-banking.webp", alt: "Glass bank building above a Gulf city skyline at night",
  },
  government: {
    reg: "TDRA · DGA",
    intro: "Government entities are moving services online and need Arabic first channels that meet national standards.",
    problems: ["Citizen services that still depend on counters and calls", "Legacy systems that do not share data", "Arabic documents that are hard to search", "National security and hosting requirements"],
    fit: [S.software, S.ai, S.security, S.joya, S.beto],
    img: "/img/ind-government.webp", alt: "Government building in a Gulf city",
  },
  "real-estate": {
    reg: "RERA · REGA",
    intro: "Developers and brokers handle high enquiry volumes and long sales cycles across many channels.",
    problems: ["Leads lost between portals, calls and WhatsApp", "Sales and finance data spread across tools", "Slow replies to buyer questions in Arabic and English", "Manual reporting for management"],
    fit: [S.software, S.ai, S.joya, S.bb],
    img: "/img/ind-real-estate.webp", alt: "Modern residential towers in a Gulf city",
  },
  healthcare: {
    reg: "DHA · MOH · NPHIES",
    intro: "Hospitals and clinics must protect patient data while reducing waiting times and admin work.",
    problems: ["Front desk load from bookings and routine questions", "Claims and records that depend on manual entry", "Patient data that must stay protected and in region", "Systems that do not connect to national platforms"],
    fit: [S.software, S.ai, S.security, S.cloud, S.joya, S.beto],
    img: "/img/ind-healthcare.webp", alt: "Hospital reception and care setting",
  },
  retail: {
    reg: "FTA VAT · ZATCA",
    intro: "Retail and FMCG teams need one view of stock, sales and customers across stores and online.",
    problems: ["Stock and sales data split across systems", "E invoicing and VAT obligations", "Online and in store channels that do not connect", "Slow, manual reporting"],
    fit: [S.software, S.cloud, S.ai, S.bb],
    img: "/img/ind-retail.webp", alt: "Retail store interior with shelves of products",
  },
  hospitality: {
    reg: "DET · MT",
    intro: "Hotels and venues want consistent guest service around the clock, in the guest's own language.",
    problems: ["Front desks stretched at peak hours", "Repeated guest questions across channels", "Guest data spread across separate systems", "Service quality that varies by shift"],
    fit: [S.ai, S.software, S.joya, S.bb],
    img: "/img/ind-hospitality.webp", alt: "Reception of a luxury hotel lobby in Dubai with Arabic screens and marble desks",
  },
  logistics: {
    intro: "Logistics and supply chain operators depend on planning speed and live visibility of fleets and shipments.",
    problems: ["Dispatch planning done by hand", "Little live visibility of vehicles and shipments", "Data spread across warehouse, fleet and finance tools", "Operations that must keep running around the clock"],
    fit: [S.ai, S.software, S.cloud, S.teams, S.bb],
    img: "/img/case-port.webp", alt: "Container port at dusk",
    caseStudy: "/case-studies/ai-dispatch-routing-uae",
  },
};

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
  itemListElement: sectors.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${site.url}/industries#${s.id}` })),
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
                  <Link href={`#${s.id}`} className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-surface/40">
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
                  {p.caseStudy && (
                    <Link href={p.caseStudy} className="mt-auto inline-flex w-fit items-center gap-2 pt-2 text-[15px] font-semibold text-accent hover:underline">
                      Read the logistics case study <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  )}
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
