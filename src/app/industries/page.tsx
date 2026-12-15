import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, TextLink } from "@/components/ui";

export const metadata = pageMeta({
  title: "GCC Industries: Banking, Government, Healthcare IT",
  description:
    "AI, software, cloud and security built for regulated Gulf sectors: banking, government, real estate, healthcare, retail and hospitality in UAE and KSA.",
  path: "/industries",
});

const sectors = [
  { name: "Banking & finance", reg: "CBUAE · SAMA", href: "#banking" },
  { name: "Government", reg: "TDRA · DGA", href: "/contact" },
  { name: "Real estate", reg: "RERA · REGA", href: "/contact" },
  { name: "Healthcare", reg: "DHA · MOH · NPHIES", href: "/contact" },
  { name: "Retail & FMCG", reg: "FTA VAT · ZATCA", href: "/contact" },
  { name: "Hospitality", reg: "DET · MT", href: "/contact" },
];

const cols = ["Software", "AI", "Cloud", "Security"];
// true = core offering, false = available
const matrix: { sector: string; caps: boolean[]; fit: string }[] = [
  { sector: "Banking & finance", caps: [false, true, true, true], fit: "Beto · Joya" },
  { sector: "Government", caps: [true, true, false, true], fit: "Beto · Joya" },
  { sector: "Real estate", caps: [true, true, false, false], fit: "Joya · Business Brain" },
  { sector: "Healthcare", caps: [true, true, true, true], fit: "Joya · Beto" },
  { sector: "Retail & FMCG", caps: [true, false, true, false], fit: "Business Brain" },
  { sector: "Hospitality", caps: [true, true, false, false], fit: "Joya" },
];

const builds = ["Private AI for compliance Q&A", "Branch queue & greeting kiosks", "Arabic KYC document OCR", "24/7 SOC & pen testing", "In region cloud landing zones"];

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Industries", item: `${site.url}/industries` },
  ],
};

function Mark({ core }: { core: boolean }) {
  return core ? (
    <span className="inline-block size-3.5 rounded-[1px] bg-primary" />
  ) : (
    <span className="inline-block size-3.5 rounded-[1px] border border-primary" />
  );
}

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={crumbs} />

      {/* Hero + index */}
      <section aria-labelledby="ind-title" className="relative overflow-hidden pt-36 pb-24 lg:pt-[170px] lg:pb-[120px]">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[720px] rounded-full bg-[radial-gradient(circle,rgba(11,95,184,0.35),transparent_65%)]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[460px_1fr] lg:gap-[64px] xl:gap-[88px]">
          <div className="flex flex-col gap-7">
            <Eyebrow>INDUSTRIES</Eyebrow>
            <h1 id="ind-title" data-reveal className="h1 text-fg">Built for regulated Gulf sectors.</h1>
            <p data-reveal className="text-lg leading-7 text-muted">Every GCC sector has its own regulator. We build for it.</p>
          </div>
          <nav aria-label="Sectors">
            <ul className="border-t border-line">
              {sectors.map((s) => (
                <li key={s.name} data-reveal className="border-b border-line">
                  <Link href={s.href} className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-surface/40 md:py-[22px]">
                    <span className="font-display text-[32px] leading-tight font-bold tracking-[-0.03em] text-fg transition-colors duration-300 group-hover:text-accent md:text-[48px]">
                      {s.name}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-subtle transition-colors group-hover:text-accent md:text-xs">
                      <span className="hidden sm:inline">{s.reg}</span>
                      <ArrowRight aria-hidden className="size-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Matrix */}
      <section aria-labelledby="matrix-title" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div data-reveal className="flex flex-col gap-5">
              <Eyebrow>SECTOR × CAPABILITY</Eyebrow>
              <h2 id="matrix-title" className="h2 text-fg">What we build, by sector.</h2>
            </div>
            <ul data-reveal className="flex gap-5 text-[13px] text-muted" aria-label="Legend">
              <li className="flex items-center gap-2"><Mark core /> Core offering</li>
              <li className="flex items-center gap-2"><Mark core={false} /> Available</li>
            </ul>
          </div>
          <div data-reveal className="overflow-x-auto rounded-sm border border-line bg-bg" tabIndex={0} role="region" aria-label="Sector capability matrix, scrolls horizontally">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <caption className="sr-only">Capabilities offered per sector. Filled square means core offering, outlined square means available.</caption>
              <thead>
                <tr className="border-b border-line">
                  {["Sector", ...cols, "Platform fit"].map((h) => (
                    <th key={h} scope="col" className="px-6 py-[18px] font-mono text-[11px] font-normal tracking-[0.16em] text-subtle uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((r) => (
                  <tr key={r.sector} className="border-b border-line transition-colors last:border-0 hover:bg-surface">
                    <th scope="row" className="px-6 py-[18px] font-display text-[15px] font-bold text-fg">{r.sector}</th>
                    {r.caps.map((c, i) => (
                      <td key={cols[i]} className="px-6 py-[18px]">
                        <Mark core={c} />
                        <span className="sr-only">{c ? "Core offering" : "Available"}</span>
                      </td>
                    ))}
                    <td className="px-6 py-[18px] text-[13px] text-accent">{r.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Banking deep dive */}
      <section id="banking" aria-labelledby="bank-title" className="section-y scroll-mt-24">
        <div className="container-x grid gap-4 lg:grid-cols-[560px_1fr]">
          <div data-reveal className="group relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-sm border border-line p-8 lg:min-h-[620px] lg:p-10">
            <Image src="/img/industries-banking.webp" alt="Glass bank building above a Gulf city skyline at night" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#05070d33_0%,#05070d00_40%,#05070dd9_100%)]" />
            <span className="relative w-fit rounded-sm border border-white/30 bg-[#05070d99] px-3 py-2 font-mono text-[11px] tracking-[0.16em] text-white">SECTOR 01 / 06</span>
            <div className="relative flex flex-col gap-3">
              <h2 id="bank-title" className="h2 text-white">Banking &amp; finance</h2>
              <p className="text-sm text-white/80">Abu Dhabi · Dubai · Riyadh · Doha</p>
            </div>
          </div>
          <div className="flex flex-col rounded-sm border border-line">
            <div data-reveal className="flex flex-col gap-4 border-b border-line p-8">
              <h3 className="font-mono text-[11px] tracking-[0.16em] text-[#f87171]">THE PRESSURE</h3>
              <p className="text-base leading-[26px] text-fg">CBUAE and SAMA cloud rules, PDPL, digital bank competition and instant Arabic service.</p>
            </div>
            <div data-reveal className="flex flex-col gap-5 border-b border-line p-8">
              <h3 className="font-mono text-[11px] tracking-[0.16em] text-accent">WHAT WE BUILD</h3>
              <ul className="flex flex-wrap gap-2.5">
                {builds.map((b) => (
                  <li key={b} className="rounded-sm border border-line-strong px-3 py-2.5 text-[13px] text-fg transition-colors hover:border-primary">{b}</li>
                ))}
              </ul>
            </div>
            <div data-reveal className="flex flex-1 flex-col justify-between gap-6 p-8 sm:flex-row sm:items-start">
              <div className="flex flex-col gap-1">
                <span className="font-display text-[44px] leading-[54px] font-bold text-accent" data-count="90" data-suffix=" days">90 days</span>
                <span className="text-[13px] text-muted">to PDPL compliance across 40 branches</span>
              </div>
              <TextLink href="/case-studies" className="sm:mt-8">Read the case study</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
