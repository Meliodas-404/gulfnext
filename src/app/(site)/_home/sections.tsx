import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowUpRight, Clock, Cloud, Code2, FileCheck, FileLock2, Handshake, KeyRound, Languages, Mail, MapPin, Phone, Rocket, Server, ShieldCheck, Sparkles, Users, Wrench } from "lucide-react";
import { Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { Portrait } from "@/components/LeaderCard";
import { leaders, leaderHeading, leaderSub } from "@/content/leaders";
import { platforms, practices, sectors, site } from "@/lib/site";
import { HoverStage } from "@/components/HoverStage";
import { ProductExplorer } from "@/components/ProductExplorer";
import { joyaIndustries, bbIndustries, betoIndustries } from "@/content/productIndustries";
import { FaqList } from "@/components/FaqList";

/* ───────── Proof strip: facts we can stand behind (client logos go here once we have permission) ───────── */
export function Stats() {
  // Two facts we can prove, each with the things it counts as links: practices with their icons, platforms with their logos.
  return (
    <section aria-label={"GulfNext Digital at a glance"} className="border-b border-line bg-surface">
      <div className="container-x grid md:grid-cols-2">
        <div className="flex flex-col gap-5 py-10 md:py-12 md:pe-12">
          <div className="flex items-end gap-4">
            <span className="font-display text-[64px] leading-[0.85] font-semibold text-accent">5</span>
            <span className="pb-1 font-display text-[20px] leading-7 font-semibold text-fg">practices, one partner</span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {practices.map((p) => {
              const Icon = practiceDesc[p.id].Icon;
              return (
                <li key={p.id}>
                  <Link href={`/services#${p.id}`} className="group inline-flex items-center gap-2 rounded-sm border border-line bg-surface-2 px-3 py-2 text-[14px] font-medium text-body transition-colors hover:border-accent hover:text-accent">
                    <Icon aria-hidden strokeWidth={1.6} className="icon-draw size-4 text-accent" />{p.short}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-col gap-5 border-t border-line py-10 md:border-t-0 md:border-l md:py-12 md:ps-12">
          <div className="flex items-end gap-4">
            <span className="font-display text-[64px] leading-[0.85] font-semibold text-accent">3</span>
            <span className="pb-1 font-display text-[20px] leading-7 font-semibold text-fg">AI platforms of our own</span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {platforms.map((p) => (
              <li key={p.name}>
                <Link href={p.href} className="group inline-flex items-center gap-2.5 rounded-sm border border-line bg-surface-2 py-1.5 ps-1.5 pe-3.5 text-[14px] font-medium text-body transition-colors hover:border-accent hover:text-accent">
                  <Image src={p.logo} alt="" width={28} height={28} className="size-7 rounded-sm transition-transform duration-300 group-hover:scale-110" />{p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── The practices: a plain list with one line icon each ───────── */
const practiceDesc: Record<string, { desc: string; Icon: typeof Code2 }> = {
  software: { desc: "Web, mobile and enterprise systems, built right to left ready from day one.", Icon: Code2 },
  ai: { desc: "Arabic AI agents, digital humans and automation for real workflows.", Icon: Sparkles },
  cloud: { desc: "Migration and hosting in UAE and KSA cloud regions, or on your own servers.", Icon: Cloud },
  security: { desc: "Testing, monitoring and data protection compliance.", Icon: ShieldCheck },
  teams: { desc: "Engineers, project managers, designers and data specialists who join your team.", Icon: Users },
};

export function Services() {
  return (
    <section aria-labelledby="services-title" className="container-x section-y flex flex-col gap-12">
      <SectionHead eyebrow="" title={<span id="services-title">Five practices, one partner.</span>}
        aside={<p className="text-[17px] leading-7">We design your system, build it, then run it for you. <TextLink href="/services">All services</TextLink></p>} />
      <HoverStage images={practices.map((p) => ({ src: `/img/home-practice-${p.id}.webp`, alt: "", caption: p.name }))}>
      <ul data-rise className="border-t border-line">
        {practices.map((p, i) => {
          const { desc, Icon } = practiceDesc[p.id];
          return (
            <li key={p.id} data-idx={i} style={{ "--i": i } as React.CSSProperties} className="border-b border-line">
              <Link href={`/services#${p.id}`} className="group grid items-center gap-x-8 gap-y-2 py-7 transition-[padding] duration-300 hover:ps-2 md:grid-cols-[48px_minmax(0,220px)_1fr_auto]">
                <Icon aria-hidden strokeWidth={1.5} className="icon-draw size-8 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                <h3 className="font-display text-[22px] leading-7 font-semibold text-fg">{p.name}</h3>
                <p className="text-[16px] leading-6 text-muted">{desc}</p>
                <ArrowUpRight aria-hidden className="hidden size-5 text-muted transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent md:block rtl:-scale-x-100" />
              </Link>
            </li>
          );
        })}
      </ul>
      </HoverStage>
    </section>
  );
}

/* ───────── Our platforms ───────── */
export function Platforms() {
  const byId: Record<string, { ind: typeof joyaIndustries.en; tall?: boolean }> = {
    joya: { ind: joyaIndustries.en, tall: true }, "business-brain": { ind: bbIndustries.en }, beto: { ind: betoIndustries.en },
  };
  return (
    <ProductExplorer title={"Products we build and run."} intro={"Three AI platforms, made in the Gulf. Pick a product, then an industry, to see what it does there."} labels={{ products: "Products", industries: "Industries", step1: "Pick a product", step2: "Pick an industry", step3: "See what it does" }}
      products={platforms.map((p) => { const k = p.href.split("/").pop()!; return { id: k, name: p.name, logo: p.logo, tagline: p.desc, href: p.href, cta: `Explore ${p.name}`, tall: byId[k].tall, industries: byId[k].ind }; })} />
  );
}

const sectorImg: Record<string, string> = {
  banking: "/img/case-bank.webp", government: "/img/ind-government.webp", "real-estate": "/img/ind-real-estate.webp",
  healthcare: "/img/ind-healthcare.webp", retail: "/img/ind-retail.webp", hospitality: "/img/ind-hospitality.webp", logistics: "/img/case-port.webp",
};

export function Industries() {
  return (
    <section aria-labelledby="ind-title" className="bg-surface-2">
      <div className="container-x section-y flex flex-col gap-12">
        <SectionHead eyebrow="INDUSTRIES" title={<span id="ind-title">Built for your sector.</span>} aside={<TextLink href="/industries">All industries</TextLink>} />
        <ul data-rise className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
          {sectors.map((s, i) => (
            <li key={s.id} style={{ "--i": i % 4 } as React.CSSProperties}>
              <Link href={`/industries/${s.id}`} className="group relative flex h-[220px] flex-col justify-end overflow-hidden rounded-sm p-4 lg:h-[300px]">
                <Image src={sectorImg[s.id]} alt={`${s.name} in the GCC`} fill sizes="(min-width:1024px) 14vw, (min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_0%,transparent)_35%,color-mix(in_oklab,var(--navy-900)_90%,transparent)_100%)]" />
                <h3 className="relative font-display text-lg leading-6 font-semibold text-white transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1.5">{s.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Why GulfNext: comparison, security and engagement models merged into short blocks ───────── */
const pillars = [
  { Icon: Languages, title: "Arabic first", desc: "Bilingual teams, RTL ready interfaces and AI tuned for Gulf Arabic as well as English." },
  { Icon: Server, title: "Your data stays in the Gulf", desc: "We host in UAE or KSA cloud regions, or on your own servers, aligned with the UAE and KSA PDPL." },
  { Icon: Activity, title: "We run what we build", desc: "After launch we operate, monitor and improve your systems, under a clear service agreement." },
];
const extras = [
  { title: "How we engage", Icon: Handshake, href: "/services#engagements", more: "Engagement models", items: [
    { Icon: FileCheck, title: "Fixed cost projects", body: "A short discovery, then an agreed scope, timeline and fixed quote." },
    { Icon: Clock, title: "Time and material", body: "Pay for the hours worked, billed monthly, as the scope evolves." },
    { Icon: Users, title: "Dedicated teams", body: "Engineers, designers and analysts who work only on your product." },
    { Icon: Wrench, title: "Maintenance and support (AMC)", body: "An annual contract for fixes, updates and monitoring after launch." },
  ] },
  { title: "Secure by default", Icon: ShieldCheck, href: "/legal#privacy", more: "Data protection", items: [
    { Icon: Server, title: "In region or on premise hosting", body: "UAE or KSA cloud regions, or your own servers." },
    { Icon: KeyRound, title: "Encryption, SSO and audit logs", body: "Encrypted data, single sign on and a record of every action." },
    { Icon: FileLock2, title: "NDA and IP protection", body: "An NDA before details are shared, and the IP for work we build is yours." },
    { Icon: Rocket, title: "Fast onboarding of your team", body: "Handover and training so your people can run what we build." },
  ] },
];

const extraImg = [
  ["/img/eng-fixed.webp", "/img/eng-tm.webp", "/img/eng-team.webp", "/img/eng-amc.webp"],
  ["/img/sec-hosting.webp", "/img/sec-encryption.webp", "/img/sec-nda.webp", "/img/sec-onboard.webp"],
];
const pillarImg = ["/img/why-arabic.webp", "/img/why-data.webp", "/img/why-run.webp"];

export function WhyGulfNext() {
  return (
    <section id="why-gulfnext" aria-labelledby="why-title" className="relative scroll-mt-28 overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_90%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_45%,color-mix(in_oklab,var(--navy-900)_95%,transparent)_100%)]" />
      <div className="container-x section-y relative flex flex-col gap-14">
        <div className="flex flex-col gap-5">
          <h2 id="why-title" className="h2 max-w-[820px] text-white">One partner, in the region, in your language.</h2>
        </div>
        {/* Three open columns divided by rules instead of three identical boxes. */}
        <ul data-rise className="grid gap-5 md:grid-cols-3">
          {pillars.map(({ Icon, title, desc }, i) => (
            <li key={title} style={{ "--i": i } as React.CSSProperties} className="group flex flex-col overflow-hidden rounded-sm border border-white/12 bg-white/[0.03] transition-[transform,border-color] duration-500 hover:-translate-y-1.5 hover:border-[#43B2E5]/50">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={pillarImg[i]} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_70%,rgba(11,31,58,0.55)_100%)]" />
              </div>
              <div className="relative flex flex-col gap-3 px-6 pt-10 pb-8">
                <span className="absolute -top-6 start-6 z-10 flex size-12 items-center justify-center rounded-sm bg-[#43B2E5] text-navy-900 shadow-[0_10px_30px_rgba(67,178,229,0.4)]">
                  <Icon aria-hidden strokeWidth={1.7} className="icon-draw size-6" />
                </span>
                <h3 className="font-display text-[24px] leading-8 font-semibold text-white">{title}</h3>
                <p className="text-[16px] leading-7 text-white/75">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
        {/* How we engage and Secure by default: two structured panels, each a 2 x 2 grid of icon items. */}
        <div className="flex flex-col gap-14">
          {extras.map((e, k) => (
            <div key={e.title} className="flex flex-col gap-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
                <h3 className="flex items-center gap-3 font-display text-[26px] leading-8 font-semibold text-white">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#43B2E5]/15 text-[#43B2E5]"><e.Icon aria-hidden strokeWidth={1.6} className="size-5" /></span>
                  {e.title}
                </h3>
                <Link href={e.href} className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#43B2E5] hover:text-white">
                  {e.more}<ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </Link>
              </div>
              <ul data-rise className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {e.items.map(({ Icon, title, body }, i) => (
                  <li key={title} style={{ "--i": i } as React.CSSProperties} className="group flex flex-col overflow-hidden rounded-sm border border-white/12 bg-white/[0.03] transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#43B2E5]/50">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={extraImg[k][i]} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                    </div>
                    <div className="relative flex flex-1 flex-col gap-2 px-5 pt-8 pb-6">
                      <span className="absolute -top-5 start-5 flex size-10 items-center justify-center rounded-sm bg-[#43B2E5] text-navy-900 shadow-[0_8px_24px_rgba(67,178,229,0.35)]">
                        <Icon aria-hidden strokeWidth={1.7} className="icon-draw size-5" />
                      </span>
                      <span className="font-display text-[18px] leading-6 font-semibold text-white">{title}</span>
                      <span className="text-[15px] leading-6 text-white/70">{body}</span>
                    </div>
                  </li>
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
      <SectionHead eyebrow="LEADERSHIP" title={<span id="lead-title">The people behind GulfNext.</span>} aside={<TextLink href="/about/leadership">Meet our leadership</TextLink>} />
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {leaders.map((l) => (
          <li key={l.id} data-reveal>
            <Link href="/about/leadership" className="group flex flex-col gap-3">
              <Portrait l={l} sizes="(min-width:1024px) 25vw, 50vw" />
              <span className="font-display text-lg font-semibold text-fg transition-colors group-hover:text-accent">{leaderHeading(l)}</span>
              {(leaderSub(l) || l.location) && <span className="-mt-2 text-sm text-muted">{leaderSub(l) ?? l.location}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── FAQ ───────── */
export const faqs = [
  { q: "What does GulfNext Digital do?", a: "We design, build and run software, AI and automation, cloud and cybersecurity for enterprises and government in the UAE and Saudi Arabia. We also make three AI platforms: Joya, Business Brain and Beto." },
  { q: "Where are you based and who do you work with?", a: "We work from Dubai and Riyadh with enterprises and government organisations in the UAE, Saudi Arabia and the wider GCC." },
  { q: "Is our data hosted inside the UAE or KSA?", a: "Yes. We host in UAE or KSA cloud regions, or on your own servers, so your data stays in the Gulf and aligns with the UAE and KSA PDPL." },
  { q: "How do engagements and pricing work?", a: "Choose a fixed cost project, time and material, a dedicated team, or maintenance and support. We scope each one with you and send a clear quote before work starts." },
  { q: "Do you work in Arabic?", a: "Yes. Our teams are bilingual, our interfaces are RTL ready, and our AI is tuned for Gulf Arabic as well as English." },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-surface-2">
      <div className="container-x section-y flex flex-col gap-12 lg:flex-row lg:gap-20">
        <div data-reveal className="flex shrink-0 flex-col gap-5 lg:w-[440px]">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="h2 text-fg">Common questions.</h2>
        </div>
        <FaqList items={faqs} />
      </div>
    </section>
  );
}

/* ───────── Closing call to action band (the full form lives on /contact only) ───────── */
export function FinalCta() {
  // A light closing section with real ways to reach us, so it reads apart from the dark partner band below it.
  return (
    <section aria-labelledby="cta-title" className="border-t border-line bg-surface">
      <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-4">
          <h2 id="cta-title" className="h2 text-fg">Tell us what you want to build.</h2>
          <p className="text-[17px] leading-7 text-muted">A senior person replies within one working day.</p>
          <Link href={"/contact"} className="group mt-3 inline-flex w-fit items-center gap-2 rounded-sm bg-teal-600 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-900">
            Start a project
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li>
            <a href={`mailto:${site.email}`} className="group flex h-full flex-col gap-3 rounded-sm border border-line bg-surface-2 p-6 transition-colors hover:border-accent">
              <span className="flex size-10 items-center justify-center rounded-sm bg-teal-600/10 text-accent"><Mail aria-hidden strokeWidth={1.6} className="icon-draw size-5" /></span>
              <span className="text-sm text-muted">Email us</span>
              <span dir="ltr" className="font-display text-[17px] font-semibold break-all text-fg">{site.email}</span>
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className="group flex h-full flex-col gap-3 rounded-sm border border-line bg-surface-2 p-6 transition-colors hover:border-accent">
              <span className="flex size-10 items-center justify-center rounded-sm bg-teal-600/10 text-accent"><Phone aria-hidden strokeWidth={1.6} className="icon-draw size-5" /></span>
              <span className="text-sm text-muted">Call us</span>
              <span dir="ltr" className="font-display text-[17px] font-semibold text-fg">{site.phone}</span>
            </a>
          </li>
          <li className="sm:col-span-2">
            <div className="flex flex-col gap-2 rounded-sm border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-3 text-sm text-muted"><MapPin aria-hidden strokeWidth={1.6} className="size-5 text-accent" />Offices</span>
              <span className="font-display text-[16px] font-semibold text-fg">Dubai · Riyadh</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
