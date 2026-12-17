import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Languages, Server, Activity } from "lucide-react";
import { Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { Portrait } from "@/components/LeaderCard";
import { leaders, leaderHeading, leaderSub } from "@/content/leaders";
import { platforms, practices, sectors } from "@/lib/site";
import { FaqList } from "@/components/FaqList";
import { HomeContactForm } from "./HomeContactForm";

/* ───────── Proof strip: facts we can stand behind (client logos go here once we have permission) ───────── */
export function Stats() {
  const stats = [
    { v: "5", count: 5, label: "Practices: software, AI, cloud, security and dedicated teams" },
    { v: "3", count: 3, label: "Our own AI platforms: Joya, Business Brain, Beto" },
    { v: "AR / EN", label: "Arabic first, bilingual delivery" },
    { v: "Gulf", label: "Your data hosted in the UAE or KSA", accent: true },
  ];
  return (
    <section aria-label="GulfNext Digital at a glance" className="border-b border-line">
      <ul className="container-x grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} data-reveal className="flex flex-col gap-2 border-l border-line-strong pl-6">
            <span className={`font-display text-[36px] leading-[44px] font-semibold tracking-[-0.03em] md:text-[48px] md:leading-[58px] ${s.accent ? "text-highlight" : "text-fg"}`}
              {...(s.count ? { "data-count": s.count } : {})}>{s.v}</span>
            <span className="text-[15px] leading-5 text-muted">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── The practices ───────── */
const practiceCards: Record<string, { desc: string; img: string; alt: string }> = {
  software: { desc: "Web, mobile and enterprise systems, RTL ready.", img: "/img/svc-code.webp", alt: "Source code for a bilingual web application on a monitor" },
  ai: { desc: "Arabic AI agents, digital humans and automation.", img: "/img/svc-ai-chip.webp", alt: "Illustration of an AI processor chip" },
  cloud: { desc: "Migration and hosting in UAE and KSA regions.", img: "/img/svc-cloud.webp", alt: "Illustration of cloud infrastructure in a data centre" },
  security: { desc: "Testing, monitoring and PDPL compliance.", img: "/img/svc-shield.webp", alt: "Illustration of a digital security shield" },
  teams: { desc: "Engineers, PMs, UI/UX and data specialists.", img: "/img/svc-teams-glass.webp", alt: "Glass icon of three people standing together as a team" },
};

export function Services() {
  return (
    <section aria-labelledby="services-title" className="container-x section-y relative flex flex-col gap-14">
      <SectionHead eyebrow="WHAT WE DO" title={<span id="services-title">Five practices. One partner.</span>}
        aside={<p className="text-[17px] leading-7">We design your system, build it, then run it for you. <TextLink href="/services">All services</TextLink></p>} />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {practices.map((p, i) => {
          const c = practiceCards[p.id];
          return (
            <li key={p.id} data-reveal>
              <Link href={`/services#${p.id}`} className="group flex h-full flex-col gap-4 rounded-sm border border-line bg-surface p-6 transition-colors hover:border-accent">
                <div className="relative h-[180px] overflow-hidden rounded-sm bg-navy-900">
                  <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 20vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">0{i + 1}</span>
                <h3 className="font-display text-xl leading-7 font-semibold text-fg">{p.name}</h3>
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
            <span className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">Our platforms</span>
            <h2 id="plat-title" className="h2 text-white">Products we build and run.</h2>
          </div>
          <p className="max-w-[380px] text-[17px] leading-7 text-white/75">Three AI platforms, made in the Gulf for Arabic first businesses.</p>
        </div>
        <ul className="grid gap-4 lg:grid-cols-3">
          {platforms.map((p) => (
            <li key={p.name} data-reveal>
              <Link href={p.href} className="group flex h-full items-center gap-5 rounded-sm border border-white/15 bg-navy-700 p-6 transition-colors hover:border-[#2FB7AE]">
                <Image src={p.logo} alt={`${p.name} logo`} width={56} height={56} className="size-14 shrink-0 rounded-sm" />
                <span className="flex flex-1 flex-col gap-1">
                  <h3 className="font-display text-xl leading-6 font-semibold text-white">{p.name}</h3>
                  <span className="text-sm leading-5 text-white/75">{p.desc}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-5 shrink-0 text-[#2FB7AE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Selected work ───────── */
const cases = [
  { tag: "LOGISTICS · UAE · CLOUD + AI", title: "A UAE logistics operator cut dispatch planning time with AI routing", result: "38% faster", img: "/img/case-port.webp", href: "/case-studies/ai-dispatch-routing-uae", alt: "Container port at dusk, where the dispatch routing system runs" },
  { tag: "BANKING · KSA · SECURITY", title: "A Saudi bank aligned its branch network with the KSA PDPL", img: "/img/case-bank.webp", alt: "Bank headquarters building" },
  { tag: "RETAIL · GCC · SOFTWARE", title: "A Gulf retailer launched a bilingual commerce platform", img: "/img/case-retail.webp", alt: "Modern retail store interior" },
];

export function CaseStudies() {
  return (
    <section aria-labelledby="cases-title" className="container-x section-y flex flex-col gap-12">
      <SectionHead eyebrow="SELECTED WORK" title={<span id="cases-title">Results, not slides.</span>} aside={<TextLink href="/case-studies">All case studies</TextLink>} />
      <ul className="grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        {cases.map((c, i) => {
          const body = (
            <>
              <div className="relative h-[260px] overflow-hidden rounded-sm md:h-[320px]">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted">{c.tag}</span>
              <h3 className="font-display text-[22px] leading-[28px] font-semibold text-fg transition-colors group-hover:text-accent">{c.title}</h3>
              {c.result ? <span className="font-display text-[34px] leading-[40px] font-semibold text-highlight">{c.result}</span>
                : <span className="text-sm text-muted">Full case study coming soon</span>}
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

/* ───────── Industries: the shared list of sectors ───────── */
const sectorImg: Record<string, string> = {
  banking: "/img/case-bank.webp", government: "/img/ind-government.webp", "real-estate": "/img/ind-real-estate.webp",
  healthcare: "/img/ind-healthcare.webp", retail: "/img/ind-retail.webp", hospitality: "/img/ind-hospitality.webp", logistics: "/img/case-port.webp",
};

export function Industries() {
  return (
    <section aria-labelledby="ind-title" className="bg-sand-100">
      <div className="container-x section-y flex flex-col gap-12">
        <SectionHead eyebrow="INDUSTRIES" title={<span id="ind-title">Built for your sector.</span>} aside={<TextLink href="/industries">All industries</TextLink>} />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
          {sectors.map((s) => (
            <li key={s.id} data-reveal>
              <Link href={`/industries/${s.id}`} className="group relative flex h-[220px] flex-col justify-end overflow-hidden rounded-sm p-4 lg:h-[300px]">
                <Image src={sectorImg[s.id]} alt={`${s.name} in the GCC`} fill sizes="(min-width:1024px) 14vw, (min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_0%,transparent)_35%,color-mix(in_oklab,var(--navy-900)_90%,transparent)_100%)]" />
                <h3 className="relative font-display text-lg leading-6 font-semibold text-white">{s.name}</h3>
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
  { title: "How we engage", items: ["Fixed cost projects", "Time and material", "Dedicated teams", "Maintenance and support (AMC)"] },
  { title: "Secure by default", items: ["In region or on premise hosting", "Encryption, SSO and audit logs", "NDA and IP protection as standard", "Fast onboarding of your team"] },
];

export function WhyGulfNext() {
  return (
    <section id="why-gulfnext" aria-labelledby="why-title" className="relative scroll-mt-28 overflow-hidden bg-navy-900 text-white">
      <Image src="/img/home-manifesto-dunes.webp" alt="" fill sizes="100vw" data-parallax="0.1" className="scale-110 object-cover opacity-60" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_90%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_45%,color-mix(in_oklab,var(--navy-900)_95%,transparent)_100%)]" />
      <div className="container-x section-y relative flex flex-col gap-14">
        <div className="flex flex-col gap-5">
          <span className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">Why GulfNext</span>
          <h2 id="why-title" className="h2 max-w-[820px] text-white">One partner, in the region, in your language.</h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ Icon, title, desc }) => (
            <li key={title} data-reveal className="flex flex-col gap-4 rounded-sm border border-white/15 bg-navy-700/70 p-7 backdrop-blur-md">
              <Icon aria-hidden strokeWidth={1.6} className="size-7 text-[#2FB7AE]" />
              <h3 className="font-display text-[22px] leading-7 font-semibold text-white">{title}</h3>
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
    <section aria-labelledby="faq-title" className="bg-sand-100">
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

/* ───────── Closing CTA with the contact form ───────── */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy-900">
      <Image src="/img/home-cta-riyadh.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-900)_95%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_80%,transparent)_55%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_100%)]" />
      <div className="container-x section-y relative grid items-start gap-12 lg:grid-cols-[1fr_520px]">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">Talk to us</span>
          <h2 id="cta-title" data-reveal className="h2 text-white">Tell us what you want to build.</h2>
          <p className="max-w-[440px] text-[17px] leading-7 text-white/80">A senior person replies within one working day.</p>
        </div>
        <HomeContactForm />
      </div>
    </section>
  );
}
