import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui";
import { Rosette } from "@/components/brand";

export const metadata = pageMeta({
  title: "About GulfNext Digital: GCC Technology Company",
  description:
    "GulfNext Digital is a GCC technology company with 150+ engineers in Dubai and Riyadh, building Arabic first AI, software and in region cloud.",
  path: "/about",
});

const stats = [
  { v: "2", s: "", label: "GCC offices" },
  { v: "150", s: "+", label: "engineers" },
  { v: "3", s: "", label: "own AI platforms", accent: true },
];

const agendas = [
  { y: "2031", t: "UAE National AI Strategy", d: "Arabic first AI for public and private services." },
  { y: "2030", t: "Saudi Vision 2030", d: "Digital transformation and sovereign data, with a local team in Riyadh." },
  { y: "2030", t: "Qatar National Vision", d: "A knowledge economy on secure cloud and AI." },
  { y: "2071", t: "UAE Centennial", d: "Home grown tech for the next generation." },
];

const principles = [
  { n: "01", t: "Arabic first.", d: "Every screen and model works in Arabic before launch." },
  { n: "02", t: "Data stays home.", d: "In region hosting is our default, not an extra." },
  { n: "03", t: "We run what we build.", d: "Our own platforms keep us honest: we operate products, not just projects." },
];

const leaders = [
  { role: "Chief Executive Officer · Dubai" },
  { role: "Chief Technology Officer" },
  { role: "Country Manager · KSA" },
];

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "About", item: `${site.url}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={crumbs} />

      {/* Hero */}
      <section aria-labelledby="about-title" className="relative flex min-h-[720px] items-end overflow-hidden pt-40 pb-20 lg:min-h-[860px] lg:pb-24">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div data-parallax="0.15" className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/img/about-hero.webp" alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#05070d66_0%,#05070d99_55%,#05070d_100%)]" />
        </div>
        <div className="container-x relative flex flex-col gap-8">
          <span data-reveal className="eyebrow text-primary!">[ ABOUT GULFNEXT DIGITAL ]</span>
          <h1 id="about-title" data-reveal className="h1 max-w-[1100px] text-white">From the Gulf.<br />For the Gulf.</h1>
          <div className="mt-4 flex flex-col gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end md:justify-between">
            <p data-reveal className="max-w-[620px] text-lg leading-[30px] text-white/85">A GCC technology company with engineers in Dubai and Riyadh.</p>
            <ul className="flex gap-8 md:gap-10">
              {stats.map((s) => (
                <li key={s.label} data-reveal className="flex flex-col">
                  <span className={`font-display text-[40px] leading-[48px] font-bold ${s.accent ? "text-primary" : "text-white"}`} data-count={s.v} data-suffix={s.s}>
                    {s.v}{s.s}
                  </span>
                  <span className="text-[13px] text-white/70">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* National agendas */}
      <section aria-labelledby="agendas-title" className="section-y">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>ALIGNED WITH NATIONAL AGENDAS</Eyebrow>
            <h2 id="agendas-title" className="h2 text-fg">Building toward the region&apos;s goals.</h2>
          </div>
          <ul className="grid border-t border-line md:grid-cols-2 lg:grid-cols-4">
            {agendas.map((a, i) => (
              <li key={a.t} data-reveal className={`group flex flex-col gap-3 border-line py-8 md:pr-8 lg:pt-10 ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "md:border-l md:pl-8" : ""} border-b lg:border-b-0`}>
                <span className="font-display text-[56px] leading-[78px] font-bold tracking-[-0.03em] text-accent transition-transform duration-500 group-hover:-translate-y-1" data-count={a.y}>{a.y}</span>
                <h3 className="font-display text-lg font-bold text-fg">{a.t}</h3>
                <p className="text-sm leading-[22px] text-muted">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="section-y relative overflow-hidden border-y border-line bg-surface">
        <Rosette className="pointer-events-none absolute -top-10 -right-40 size-[640px] text-primary opacity-[0.07]" />
        <div className="container-x relative flex flex-col">
          <h2 id="principles-title" className="pb-10">
            <Eyebrow>HOW WE WORK</Eyebrow>
          </h2>
          <ol className="border-t border-line">
            {principles.map((p) => (
              <li key={p.n} data-reveal className="grid gap-4 border-b border-line py-9 transition-colors hover:bg-bg/30 md:grid-cols-[60px_1fr] lg:grid-cols-[108px_1fr_512px] lg:items-center">
                <span className="font-mono text-xs text-accent">{p.n}</span>
                <h3 className="font-display text-[34px] leading-tight font-bold tracking-[-0.03em] text-fg md:text-[48px] lg:text-[56px]">{p.t}</h3>
                <p className="text-base leading-[26px] text-muted md:col-start-2 lg:col-start-3">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership + careers */}
      <section aria-labelledby="leaders-title" className="section-y">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>LEADERSHIP</Eyebrow>
            <h2 id="leaders-title" className="h2 text-fg">The people accountable.</h2>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.22fr]">
            {leaders.map((l) => (
              <li key={l.role} data-reveal className="group flex flex-col gap-3">
                <div aria-hidden className="flex aspect-[294/380] items-center justify-center rounded-sm border border-line bg-surface transition-colors group-hover:border-primary">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-subtle">PORTRAIT</span>
                </div>
                <h3 className="pt-2 font-display text-lg font-bold text-fg">Full name</h3>
                <p className="text-[13px] text-muted">{l.role}</p>
              </li>
            ))}
            <li data-reveal className="sm:col-span-2 lg:col-span-1">
              <Link href="/careers" className="group flex h-full min-h-[380px] flex-col justify-between rounded-sm bg-primary-strong p-8 text-white transition-colors hover:bg-[#0a54a3] lg:aspect-auto lg:max-h-[380px]">
                <span className="font-mono text-[11px] tracking-[0.16em] text-white/80">[ CAREERS ]</span>
                <span className="flex flex-col gap-4">
                  <span className="font-display text-[30px] leading-[38px] font-bold tracking-[-0.02em]">Build the Gulf&apos;s next platforms with us.</span>
                  <span className="text-[13px] text-white/80">12 open roles · Dubai · Riyadh · Remote</span>
                  <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                    See open roles <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
