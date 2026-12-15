import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Mic, Eye, Brain, Database, ShieldCheck, Zap, Lightbulb, Wrench, Activity } from "lucide-react";
import { Button, Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { Rosette } from "@/components/brand";
import { Words } from "@/components/motion/Words";
import { site } from "@/lib/site";
import { FaqList } from "./Faq";

export function Stats() {
  const stats = [
    { v: "4", count: 4, label: "Practices: AI, software, cloud, security" },
    { v: "6", count: 6, label: "GCC markets served" },
    { v: "AR / EN", label: "Bilingual teams and delivery" },
    { v: "24/7", label: "Local support, Dubai and Riyadh", accent: true },
  ];
  return (
    <section aria-label="GulfNext at a glance" className="border-b border-line">
      <ul className="container-x grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} data-reveal className="flex flex-col gap-2 border-l border-line-strong pl-6">
            <span
              className={`font-display text-[36px] leading-[44px] font-semibold tracking-[-0.03em] md:text-[48px] md:leading-[58px] ${s.accent ? "text-accent" : "text-fg"}`}
              {...(s.count ? { "data-count": s.count } : {})}
            >
              {s.v}
            </span>
            <span className="text-[15px] leading-[18px] text-muted">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LogoMarquee() {
  const logos = Array.from({ length: 6 }, (_, i) => i);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={hidden || undefined}>
      {logos.map((i) => (
        <li key={i} className="font-display text-xl leading-6 font-bold whitespace-nowrap text-subtle">CLIENT LOGO</li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Trusted by" className="border-b border-line">
      <div className="container-x flex flex-col gap-6 py-9 md:flex-row md:items-center md:gap-16">
        <p className="shrink-0 font-mono text-xs tracking-[0.14em] text-subtle">TRUSTED BY TEAMS IN</p>
        <div className="marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee-track flex">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-title" className="relative overflow-hidden">
      <div data-chev="manifesto" aria-hidden className="pointer-events-none absolute inset-x-[30%] inset-y-[15%] hidden lg:block" />
      <Image src="/img/home-manifesto-dunes.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--bg)_0%,color-mix(in_oklab,var(--bg)_70%,transparent)_40%,color-mix(in_oklab,var(--bg)_70%,transparent)_60%,var(--bg)_100%)]" />
      <div className="container-x relative flex flex-col items-center gap-8 py-28 text-center md:py-[180px]">
        <Eyebrow>WHY GULFNEXT</Eyebrow>
        <h2 id="manifesto-title" className="sr-only">Why GulfNext</h2>
        <Words
          className="h2 max-w-[1120px] text-fg"
          parts={["One partner that", { hl: "designs, builds and runs" }, "your technology, in the region, in your language."]}
        />
      </div>
    </section>
  );
}

const services = [
  { n: "01", title: "Software development", desc: "Web, mobile and enterprise platforms.", img: "/img/svc-code.webp", href: "/services#software", alt: "Code on a monitor" },
  { n: "02", title: "AI & automation", desc: "Agents, digital humans, automation.", img: "/img/svc-ai-chip.webp", href: "/services#ai", alt: "Glowing AI chip" },
  { n: "03", title: "Cloud solutions", desc: "In region hosting and private AI.", img: "/img/svc-cloud.webp", href: "/services#cloud", alt: "Cloud data centre" },
  { n: "04", title: "Cybersecurity", desc: "SOC, testing and PDPL compliance.", img: "/img/svc-shield.webp", href: "/services#security", alt: "Digital security shield" },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="container-x section-y relative flex flex-col gap-14">
      <div data-chev="services" aria-hidden className="pointer-events-none absolute top-[60px] right-[18%] hidden h-[200px] w-[40%] lg:block" />
      <SectionHead eyebrow="WHAT WE DO" title={<span id="services-title">Four practices. One partner.</span>} aside={<TextLink href="/services">All services</TextLink>} />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <li key={s.n} data-reveal>
            <Link href={s.href} data-cursor="Explore" className="group flex h-full flex-col gap-5 rounded-sm border border-line bg-surface p-7 transition-colors hover:border-primary">
              <div className="relative h-[220px] overflow-hidden rounded-sm">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <span className="font-mono text-[11px] leading-[14px] tracking-[0.14em] text-accent">{s.n}</span>
              <h3 className="font-display text-[22px] leading-7 font-bold text-fg">{s.title}</h3>
              <p className="text-[15px] leading-6 text-muted">{s.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const caps = [
  { Icon: Mic, title: "Arabic voice AI", desc: "Tuned for Gulf dialects, not just MSA." },
  { Icon: Eye, title: "Computer vision", desc: "Visitor detection and Arabic OCR." },
  { Icon: Brain, title: "Model agnostic", desc: "Open or commercial. Switch with a setting." },
  { Icon: Database, title: "Unified business data", desc: "Sales, finance and operations in one source." },
  { Icon: ShieldCheck, title: "Private by design", desc: "On premise or in region. Always yours." },
  { Icon: Zap, title: "Live in weeks", desc: "Local engineers in Dubai and Riyadh.", hl: true },
];

export function AiStack() {
  return (
    <section aria-labelledby="ai-title" className="container-x flex flex-col gap-16 pb-24 lg:pb-40">
      <SectionHead eyebrow="OUR AI CAPABILITY" title={<span id="ai-title">The complete AI stack.</span>} aside={<p className="text-[17px] leading-7">Voice, vision, language, data and private infrastructure. Built for Arabic.</p>} />
      <ul className="grid border-t border-l border-line md:grid-cols-2 lg:grid-cols-3">
        {caps.map(({ Icon, title, desc, hl }) => (
          <li key={title} data-reveal className={`flex flex-col gap-5 border-r border-b border-line p-8 md:p-10 ${hl ? "bg-primary-strong" : "transition-colors hover:bg-surface"}`}>
            <Icon aria-hidden strokeWidth={1.6} className={`size-7 ${hl ? "text-white" : "text-primary"}`} />
            <h3 className={`font-display text-[22px] leading-7 font-bold ${hl ? "text-white" : "text-fg"}`}>{title}</h3>
            <p className={`text-[15px] leading-6 ${hl ? "text-[#DCEBFA]" : "text-muted"}`}>{desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const industries = [
  { tag: "SOFTWARE · AI", title: "Real estate", img: "/img/ind-real-estate.webp" },
  { tag: "AI · CLOUD", title: "Retail & FMCG", img: "/img/ind-retail.webp" },
  { tag: "AI · SECURITY", title: "Healthcare", img: "/img/ind-healthcare.webp" },
  { tag: "CLOUD · SECURITY", title: "Government", img: "/img/ind-government.webp" },
];

export function Industries() {
  return (
    <section aria-labelledby="ind-title" className="container-x flex flex-col gap-12 pb-24 lg:pb-40">
      <SectionHead eyebrow="INDUSTRIES" title={<span id="ind-title">Built for your industry.</span>} aside={<TextLink href="/industries">All industries</TextLink>} />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {industries.map((it) => (
          <li key={it.title} data-reveal>
            <Link href="/industries" data-cursor="View" className="group relative flex h-[380px] flex-col justify-end gap-2 overflow-hidden rounded-sm p-7 lg:h-[480px]">
              <Image src={it.img} alt={`${it.title} in the GCC`} fill sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#05070d00_40%,#05070de6_100%)]" />
              <span className="relative font-mono text-[11px] leading-[14px] tracking-[0.14em] text-[#45B1E5]">{it.tag}</span>
              <h3 className="relative font-display text-[26px] leading-8 font-bold text-white">{it.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const models = [
  { Icon: Lightbulb, title: "Consult", desc: "Digital and AI strategy, roadmaps and Vision 2030 / UAE AI Strategy alignment.", meta: "2 TO 6 WEEKS" },
  { Icon: Wrench, title: "Build", desc: "Fixed scope projects or dedicated squads.", meta: "PROJECT OR SQUAD" },
  { Icon: Activity, title: "Run", desc: "Managed services with SLAs: cloud ops, security monitoring and AI model care.", meta: "24/7 · SLA BACKED" },
];

export function Engagement() {
  return (
    <section aria-labelledby="eng-title" className="container-x section-y flex flex-col gap-12">
      <SectionHead eyebrow="HOW WE WORK WITH YOU" title={<span id="eng-title">Engage the way you need.</span>} />
      <ul className="grid border-t border-line md:grid-cols-3">
        {models.map(({ Icon, title, desc, meta }, i) => (
          <li key={title} data-reveal className={`flex flex-col gap-[18px] py-9 md:px-9 ${i === 0 ? "md:pl-0" : ""} ${i === 2 ? "md:pr-0" : "border-b border-line md:border-b-0 md:border-r"}`}>
            <Icon aria-hidden strokeWidth={1.6} className="size-7 text-primary" />
            <h3 className="font-display text-2xl leading-[30px] font-bold text-fg">{title}</h3>
            <p className="text-[15px] leading-6 text-muted">{desc}</p>
            <span className="font-mono text-xs leading-4 text-subtle">{meta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const cases = [
  { tag: "LOGISTICS · UAE · CLOUD + AI", title: "Client name cut dispatch planning time with AI routing", result: "38% faster", count: 38, suffix: "% faster", img: "/img/case-port.webp", href: "/case-studies/ai-dispatch-routing-uae", alt: "Container port at dusk" },
  { tag: "BANKING · KSA · SECURITY", title: "Client name reached PDPL compliance across 40 branches", result: "90 days", count: 90, suffix: " days", img: "/img/case-bank.webp", href: "/case-studies", alt: "Bank headquarters" },
  { tag: "RETAIL · QATAR · SOFTWARE", title: "Client name launched a bilingual commerce platform", result: "+64%", count: 64, prefix: "+", suffix: "%", img: "/img/case-retail.webp", href: "/case-studies", alt: "Modern retail store" },
];

export function CaseStudies() {
  return (
    <section aria-labelledby="cases-title" className="container-x flex flex-col gap-12 pb-24 lg:pb-40">
      <SectionHead eyebrow="SELECTED WORK" title={<span id="cases-title">Results, not slides.</span>} aside={<TextLink href="/case-studies">All case studies</TextLink>} />
      <ul className="grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        {cases.map((c, i) => (
          <li key={c.title} data-reveal className={i === 0 ? "md:col-span-2 lg:col-span-1" : ""}>
            <Link href={c.href} data-cursor="Read" className="group flex flex-col gap-[18px]">
              <div className="relative h-[260px] overflow-hidden rounded-sm md:h-[340px]">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <span className="font-mono text-[11px] leading-[14px] tracking-[0.14em] text-subtle">{c.tag}</span>
              <h3 className="font-display text-[22px] leading-[28px] font-bold text-fg transition-colors group-hover:text-accent md:text-2xl md:leading-[30px]">{c.title}</h3>
              <span className="font-display text-[40px] leading-[48px] font-bold text-accent" data-count={c.count} data-suffix={c.suffix} {...(c.prefix ? { "data-prefix": c.prefix } : {})}>
                {c.result}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const plats = [
  { name: "Joya", desc: "AI receptionist", logo: "/img/logo-joya.webp", href: "/platforms/joya" },
  { name: "Business Brain", desc: "Business operating system", logo: "/img/logo-bb.webp", href: "/platforms/business-brain" },
  { name: "Beto", desc: "Private enterprise AI", logo: "/img/logo-beto.webp", href: "/platforms/beto" },
];

export function Platforms() {
  return (
    <section id="platforms" aria-labelledby="plat-title" className="scroll-mt-28 border-y border-line bg-surface">
      <div className="container-x section-y flex flex-col gap-10">
        <SectionHead eyebrow="OUR PLATFORMS" title={<span id="plat-title">Our own platforms.</span>} aside="Three AI platforms we build and run ourselves." />
        <ul className="grid gap-4 md:grid-cols-3">
          {plats.map((p) => (
            <li key={p.name} data-reveal>
              <Link href={p.href} className="group flex items-center gap-5 rounded-sm border border-line-strong bg-bg p-6 transition-colors hover:border-primary">
                <Image src={p.logo} alt={`${p.name} logo`} width={56} height={56} className="size-14 shrink-0 rounded-sm" />
                <span className="flex flex-1 flex-col gap-1">
                  <h3 className="font-display text-xl leading-6 font-bold text-fg">{p.name}</h3>
                  <span className="text-sm leading-[18px] text-muted">{p.desc}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PartnerWithUs() {
  const motive = [
    { k: "OUR MISSION", v: "Make world class AI work in Arabic, inside the Gulf." },
    { k: "WHO WE SERVE", v: "Enterprises and government across the six GCC states." },
    { k: "WHAT PARTNERS GET", v: "Proven platforms, local engineers and shared revenue." },
  ];
  const pm = [
    { n: "01", t: "Resell", d: "Offer Joya, Business Brain and Beto to your clients." },
    { n: "02", t: "Refer", d: "Introduce projects. Earn on every signed deal." },
    { n: "03", t: "Build together", d: "Joint solutions for government and enterprise tenders.", hl: true },
  ];
  return (
    <section aria-labelledby="partner-title" className="relative overflow-hidden">
      <Rosette className="absolute top-10 -right-[120px] size-[360px] opacity-[0.09] md:size-[560px]" />
      <div className="container-x section-y relative flex flex-col gap-14">
        <SectionHead eyebrow="PARTNER WITH US" title={<span id="partner-title">Grow with us in the GCC.</span>} aside={<Button href="/partners">Become a partner</Button>} />
        <ul className="grid border-y border-line md:grid-cols-3">
          {motive.map((m, i) => (
            <li key={m.k} data-reveal className={`flex flex-col gap-3 py-8 md:px-8 ${i === 0 ? "md:pl-0" : ""} ${i === 2 ? "md:pr-0" : "border-b border-line md:border-b-0 md:border-r"}`}>
              <span className="font-mono text-[11px] leading-[14px] tracking-[0.14em] text-subtle">{m.k}</span>
              <p className="font-display text-xl leading-7 font-bold text-fg">{m.v}</p>
            </li>
          ))}
        </ul>
        <ul className="grid gap-4 md:grid-cols-3">
          {pm.map((p) => (
            <li key={p.n} data-reveal className={`flex flex-col gap-4 rounded-sm border p-8 transition-colors hover:border-primary ${p.hl ? "border-primary bg-primary/[0.08]" : "border-line-strong bg-surface"}`}>
              <span className="font-display text-[40px] leading-[48px] font-bold text-accent">{p.n}</span>
              <h3 className="font-display text-[22px] leading-7 font-bold text-fg">{p.t}</h3>
              <p className="text-[15px] leading-6 text-muted">{p.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const rows = [
  ["Gulf Arabic voice & text", "✓ Native", "Partial", "12+ months"],
  ["Data stays in UAE / KSA", "✓ Always", "Rarely", "✓"],
  ["AI, software, cloud and security in one partner", "✓ One partner", "3 or 4 vendors", "Large team"],
  ["Time to go live", "Weeks", "Months", "Year+"],
];

export function Comparison() {
  return (
    <section aria-labelledby="cmp-title" className="border-y border-line bg-surface">
      <div className="container-x section-y flex flex-col gap-12">
        <SectionHead eyebrow="WHY TEAMS SWITCH" title={<span id="cmp-title">Why GulfNext.</span>} />
        <div data-reveal className="overflow-x-auto rounded-sm border border-line">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line font-mono text-xs tracking-[0.12em]">
                <th scope="col" className="w-2/5 px-7 py-5 font-normal text-subtle">CAPABILITY</th>
                <th scope="col" className="px-7 py-5 font-normal text-accent">GULFNEXT</th>
                <th scope="col" className="px-7 py-5 font-normal text-subtle">GLOBAL VENDORS</th>
                <th scope="col" className="px-7 py-5 font-normal text-subtle">BUILD IN HOUSE</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([c, g, v, b]) => (
                <tr key={c} className="border-b border-line text-base leading-5 transition-colors last:border-b-0 hover:bg-bg">
                  <th scope="row" className="px-7 py-[22px] font-normal text-fg">{c}</th>
                  <td className="px-7 py-[22px] font-semibold text-accent">{g}</td>
                  <td className="px-7 py-[22px] text-subtle">{v}</td>
                  <td className="px-7 py-[22px] text-subtle">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Discover", "A 30 minute call to map your goals."],
  ["02", "Pilot", "A live pilot on your own content, in Arabic and English."],
  ["03", "Deploy", "In region cloud or on premise, fully integrated."],
  ["04", "Scale", "Local support, monthly tuning and new use cases."],
];

export function HowWeDeploy() {
  return (
    <section aria-labelledby="deploy-title" className="container-x section-y flex flex-col gap-14">
      <SectionHead eyebrow="FROM DEMO TO LIVE" title={<span id="deploy-title">Four steps. Zero guesswork.</span>} />
      <ol className="grid gap-y-4 border-t border-line md:grid-cols-2 lg:grid-cols-4">
        {steps.map(([n, t, d]) => (
          <li key={n} data-reveal className="flex flex-col gap-4 pt-8 pr-8">
            <span className="font-display text-[48px] leading-[58px] font-light text-accent">{n}</span>
            <h3 className="font-display text-[22px] leading-7 font-bold text-fg">{t}</h3>
            <p className="text-[15px] leading-6 text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TestimonialSecurity() {
  const items = ["UAE PDPL & KSA PDPL aligned", "In region or on premise hosting", "Encryption, SSO and audit logs", "ISO 27001 roadmap"];
  return (
    <section aria-labelledby="sec-title" className="grid gap-4 px-2 pb-3 md:px-3 lg:grid-cols-[1.4fr_1fr]">
      <figure data-reveal className="flex min-h-[420px] flex-col justify-between gap-10 rounded-sm bg-primary-strong p-8 md:p-14 lg:h-[520px]">
        <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden>
          <path d="M0 32V18C0 8 6 1 16 0v6c-5 1-8 5-8 10h8v16H0zm24 0V18c0-10 6-17 16-18v6c-5 1-8 5-8 10h8v16H24z" fill="#45B1E5" />
        </svg>
        <blockquote className="font-display text-2xl leading-[34px] font-semibold tracking-[-0.02em] text-white md:text-[34px] md:leading-[46px]">
          “GulfNext took us from idea to a live bilingual platform in weeks, and they still run and secure it for us today.”
        </blockquote>
        <figcaption className="flex flex-col gap-1">
          <span className="text-base leading-5 font-semibold text-white">Client name, COO</span>
          <span className="text-sm leading-[18px] text-[#DCEBFA]">Client company · Dubai</span>
        </figcaption>
      </figure>
      <div data-reveal className="flex min-h-[420px] flex-col justify-between gap-10 rounded-sm border border-line p-8 md:p-14 lg:h-[520px]">
        <div className="flex flex-col gap-4">
          <Eyebrow>SECURITY &amp; COMPLIANCE</Eyebrow>
          <h2 id="sec-title" className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.03em] text-fg">Secure by default.</h2>
        </div>
        <ul className="flex flex-col gap-3.5">
          {items.map((t) => (
            <li key={t} className="flex items-center gap-3 text-base leading-5 text-body">
              <Check aria-hidden className="size-5 shrink-0 text-primary" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PartnersOffices() {
  const logos = ["PARTNER LOGO", "PARTNER LOGO", "PARTNER LOGO", "CERTIFICATION"];
  const offices = [
    { city: "Dubai", sub: "Headquarters · UAE", geo: "25.20°N 55.27°E" },
    { city: "Riyadh", sub: "Regional office · KSA", geo: "24.71°N 46.67°E" },
  ];
  return (
    <section aria-labelledby="offices-title" className="grid gap-4 px-2 pb-3 md:px-3 lg:grid-cols-2">
      <div data-reveal className="flex flex-col justify-between gap-8 rounded-sm border border-line p-8 md:p-12">
        <Eyebrow>PARTNERS &amp; CERTIFICATIONS</Eyebrow>
        <ul className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          {logos.map((l, i) => (
            <li key={i} className="rounded-sm border border-line py-[22px] text-center font-display text-sm font-bold text-subtle sm:w-[180px] sm:text-base">{l}</li>
          ))}
        </ul>
      </div>
      <div data-reveal className="flex flex-col gap-6 rounded-sm border border-line p-8 md:p-12">
        <Eyebrow>OFFICES</Eyebrow>
        <h2 id="offices-title" className="sr-only">Offices</h2>
        <ul>
          {offices.map((o, i) => (
            <li key={o.city} className={`flex items-start justify-between gap-4 ${i === 0 ? "border-b border-line pb-5" : "pt-6"}`}>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-[28px] leading-[34px] font-bold text-fg">{o.city}</h3>
                <span className="text-sm leading-[18px] text-muted">{o.sub}</span>
              </div>
              <span className="font-mono text-xs leading-4 text-subtle">{o.geo}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const faqs = [
  { q: "What does GulfNext Digital do?", a: "We are a GCC technology partner. We design, build and run software, AI and automation, cloud and cybersecurity for enterprises across the UAE, Saudi Arabia and the wider Gulf." },
  { q: "Which countries do you serve?", a: "All six GCC states: the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, with teams in Dubai and Riyadh." },
  { q: "Is our data hosted inside the UAE or KSA?", a: "Yes. We host in region or on premise, so your data stays inside the UAE or KSA and aligns with local PDPL rules." },
  { q: "How do engagements and pricing work?", a: "Consult, build or run. Fixed scope projects, dedicated squads or managed services with SLAs, priced to the scope you need." },
  { q: "Do you work in Arabic?", a: "Yes. Our teams are bilingual, and our AI is tuned for Gulf Arabic dialects as well as English." },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="container-x flex flex-col gap-12 pt-24 pb-24 lg:flex-row lg:gap-20 lg:pt-40 lg:pb-40">
      <div data-reveal className="flex shrink-0 flex-col gap-5 lg:w-[440px]">
        <Eyebrow>FAQ</Eyebrow>
        <h2 id="faq-title" className="h2 text-fg">Common questions.</h2>
      </div>
      <FaqList items={faqs} />
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden">
      <Image src="/img/home-cta-riyadh.webp" alt="" fill sizes="(min-width:1024px) 1px, 100vw" className="object-cover lg:hidden" />
      <Image src="/img/home-cta-plain.webp" alt="" fill sizes="100vw" className="hidden object-cover lg:block" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#05070df2_0%,#05070d8c_55%,#05070d26_100%)] max-md:bg-[#05070dcc]" />
      <div className="container-x relative grid items-center gap-10 py-24 lg:grid-cols-[1fr_auto] lg:pt-40 lg:pb-12">
        <div className="flex flex-col gap-10 lg:pb-24">
          <h2 id="cta-title" data-reveal className="h2 text-white">
            What&apos;s next<br />is <span className="text-[#45B1E5]">yours.</span>
          </h2>
          <div data-reveal className="flex flex-wrap gap-3">
            <Button href="/contact" size="lg">Talk to us</Button>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-sm border border-white/30 px-[30px] py-[18px] text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10">
              WhatsApp us
            </a>
          </div>
        </div>
        {/* Dock for the scroll travelling 3D chevron (desktop only). */}
        <div data-chev="cta" aria-hidden className="relative hidden h-[420px] w-[420px] lg:block" />
      </div>
    </section>
  );
}
