import Image from "next/image";
import clsx from "clsx";
import { Compass, Hammer, Activity } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, TextLink } from "@/components/ui";
import { PracticeTabs } from "./_components/PracticeTabs";
import { Faq } from "./_components/Faq";
import { ScopeForm } from "./_components/ScopeForm";

export const metadata = pageMeta({
  title: "IT Services UAE & KSA: Software, AI, Cloud, Security",
  description:
    "Software development, Arabic AI and automation, in region cloud and cybersecurity services for GCC enterprises in Dubai, Abu Dhabi and Riyadh.",
  path: "/services",
});

const practices = [
  {
    id: "software", n: "01", label: "SOFTWARE DEVELOPMENT", title: "Software that speaks your market.",
    body: "Apps and enterprise systems, RTL ready, linked to UAE Pass, Nafath and local payments.",
    items: ["Web & mobile apps", "ERP & CRM platforms", "E commerce & portals", "API & system integration", "UX/UI design (AR/EN)", "Legacy modernisation"],
    stat: { v: "120", s: "+", label: "projects shipped" }, cta: "Explore software",
    img: "/img/practice-software.webp", alt: "Glass laptop and phone showing enterprise app screens",
  },
  {
    id: "ai", n: "02", label: "AI & AUTOMATION", title: "AI that works in Arabic.",
    body: "Agents, digital humans and automations trained on your own data, fluent in Gulf Arabic and English, and deployed safely.",
    items: ["AI agents & copilots", "Digital humans & kiosks", "Arabic NLP, OCR & speech", "Workflow automation (RPA)", "Predictive analytics", "Private LLM deployment"],
    stat: { v: "40", s: "%", label: "avg. hours automated" }, cta: "Explore AI & automation",
    img: "/img/practice-ai.webp", alt: "Glossy glass AI head with a glowing neural brain",
  },
  {
    id: "cloud", n: "03", label: "CLOUD SOLUTIONS", title: "Cloud that stays in region.",
    body: "Move to in region cloud or private servers. Costs, uptime and residency under control.",
    items: ["Cloud migration", "UAE / KSA data residency", "DevOps & CI/CD", "Kubernetes & containers", "Private GPU infrastructure", "FinOps & cost control"],
    stat: { v: "99.95", s: "%", label: "uptime SLA" }, cta: "Explore cloud",
    img: "/img/practice-cloud.webp", alt: "Glossy blue server rack under a glass cloud",
  },
  {
    id: "security", n: "04", label: "CYBERSECURITY", title: "Security you can prove.",
    body: "Assess, protect and monitor around the clock, aligned with UAE IA, NCA ECC and UAE and KSA PDPL requirements.",
    items: ["Security assessments", "Penetration testing", "24/7 SOC monitoring", "PDPL & NCA compliance", "Identity & access (IAM)", "Incident response"],
    stat: { v: "24/7", s: "", label: "local SOC coverage" }, cta: "Explore cybersecurity",
    img: "/img/practice-security.webp", alt: "Glass padlock inside a protective dome",
  },
];

const models = [
  { icon: Compass, title: "Consult", body: "Digital and AI strategy, roadmaps and Vision 2030 / UAE AI Strategy alignment.", tag: "2 TO 6 WEEKS" },
  { icon: Hammer, title: "Build", body: "Fixed scope projects or dedicated squads.", tag: "PROJECT OR SQUAD" },
  { icon: Activity, title: "Run", body: "Managed services with SLAs: cloud ops, security monitoring and AI model care.", tag: "24/7 · SLA BACKED" },
];

const steps = [
  { n: "01", t: "Discover", d: "A 30 minute call to map your goals." },
  { n: "02", t: "Pilot", d: "A live pilot on your own content, in Arabic and English." },
  { n: "03", t: "Deploy", d: "In region cloud or on premise, fully integrated." },
  { n: "04", t: "Scale", d: "Local support, monthly tuning and new use cases." },
];

const faqs = [
  { q: "Can you work with our existing systems?", a: "Yes. SAP, Oracle, Dynamics, Salesforce, UAE Pass, Nafath and ZATCA e invoicing." },
  { q: "Do you offer fixed price projects?", a: "Yes. After a short discovery we agree a clear scope, timeline and fixed quote. Squads are billed monthly." },
  { q: "Which compliance frameworks do you cover?", a: "UAE IA, NCA ECC, CBUAE and SAMA cloud rules, and UAE and KSA PDPL, with data hosted in region." },
  { q: "Can you provide a dedicated team?", a: "Yes. Dedicated squads of engineers, designers and data specialists in Dubai and Riyadh, working in your sprints." },
  { q: "What support do you offer after launch?", a: "Local support with SLAs, 24/7 monitoring, monthly tuning and a roadmap of new use cases." },
];

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const serviceLd = practices.map((p) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: p.label.charAt(0) + p.label.slice(1).toLowerCase(),
  description: p.body,
  serviceType: p.items,
  provider: { "@id": `${site.url}/#org` },
  areaServed: ["AE", "SA", "QA", "KW", "OM", "BH"],
  availableLanguage: ["en", "ar"],
  url: `${site.url}/services#${p.id}`,
}));

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={faqLd} />
      {serviceLd.map((d, i) => <JsonLd key={i} data={d} />)}

      {/* Hero */}
      <section aria-labelledby="services-title" className="p-2 md:p-3">
        <div className="relative flex min-h-[640px] flex-col justify-end overflow-hidden rounded-sm px-5 pt-32 pb-[150px] md:px-10 lg:h-[736px] lg:px-16">
          <div className="absolute inset-0 overflow-hidden" aria-hidden>
            <div data-parallax="0.15" className="absolute -inset-y-[10%] inset-x-0">
              <Image src="/img/services-hero.webp" alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#05070df2_0%,#05070d99_50%,#05070d1a_85%)]" />
          </div>
          <div className="relative flex max-w-[760px] flex-col gap-6">
            <span data-reveal className="eyebrow text-primary!">[ SERVICES ]</span>
            <h1 id="services-title" data-reveal className="h1 text-white">Design. Build. Run.</h1>
            <p data-reveal className="lead max-w-[580px] text-[#d6e4f3]">Four practices. Arabic and English. Hosted in region.</p>
          </div>
        </div>
      </section>

      <div className="relative">
        <PracticeTabs />

        {practices.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-40">
              <div className={clsx("container-x flex flex-col gap-10 py-16 md:py-20 lg:items-center lg:gap-20", flip ? "lg:flex-row-reverse" : "lg:flex-row", i === 0 && "lg:pt-28")}>
                <div data-reveal className="group relative aspect-[580/560] w-full shrink-0 overflow-hidden rounded-sm border border-line lg:w-[44%] lg:max-w-[580px]">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 580px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-7">
                  <span data-reveal className="eyebrow">{p.n} · {p.label}</span>
                  <h2 id={`${p.id}-title`} data-reveal className="h2 text-fg">{p.title}</h2>
                  <p data-reveal className="text-[17px] leading-7 text-muted">{p.body}</p>
                  <ul data-reveal className="grid border-t border-line sm:grid-cols-2">
                    {p.items.map((it) => (
                      <li key={it} className="border-b border-line py-3.5 text-[15px] text-fg transition-colors hover:text-accent">
                        <span aria-hidden className="text-accent">› </span>{it}
                      </li>
                    ))}
                  </ul>
                  <div data-reveal className="flex flex-wrap items-center gap-8">
                    <div className="flex flex-col">
                      {p.stat.v === "24/7" ? (
                        <span className="font-display text-[40px] leading-[48px] font-bold text-accent">24/7</span>
                      ) : (
                        <span className="font-display text-[40px] leading-[48px] font-bold text-accent" data-count={p.stat.v} data-suffix={p.stat.s}>
                          {p.stat.v}{p.stat.s}
                        </span>
                      )}
                      <span className="text-[13px] text-subtle">{p.stat.label}</span>
                    </div>
                    <TextLink href="/contact">{p.cta}</TextLink>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Engagement models */}
      <section aria-labelledby="engage-title" className="section-y mt-16 border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>HOW WE WORK WITH YOU</Eyebrow>
            <h2 id="engage-title" className="h2 text-fg">Engage the way you need.</h2>
          </div>
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {models.map((m) => (
              <li key={m.title} data-reveal className="group flex flex-col gap-4 bg-surface p-9 transition-colors hover:bg-surface-2">
                <m.icon aria-hidden className="size-7 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                <h3 className="pt-6 font-display text-2xl font-bold text-fg">{m.title}</h3>
                <p className="text-base leading-6 text-muted">{m.body}</p>
                <span className="mt-auto pt-4 font-mono text-xs tracking-[0.16em] text-subtle">{m.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Four steps */}
      <section aria-labelledby="steps-title" className="section-y">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>FROM DEMO TO LIVE</Eyebrow>
            <h2 id="steps-title" className="h2 text-fg">Four steps. Zero guesswork.</h2>
          </div>
          <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s) => (
              <li key={s.n} data-reveal className="group flex flex-col gap-3 border-t border-line pt-8 transition-colors hover:border-primary">
                <span className="font-display text-5xl font-light text-accent">{s.n}</span>
                <h3 className="pt-4 font-display text-xl font-bold text-fg">{s.t}</h3>
                <p className="text-base leading-6 text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="pb-24 lg:pb-40">
        <div className="container-x grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-20">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title" className="h2 text-fg">Common questions.</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Scope form */}
      <section aria-labelledby="scope-title" className="relative overflow-hidden bg-[linear-gradient(135deg,#061a3a_0%,#0b5fb8_100%)] py-24 lg:py-28">
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center lg:gap-20">
          <div className="flex flex-col gap-7">
            <span data-reveal className="eyebrow text-white/80!">[ START A PROJECT ]</span>
            <h2 id="scope-title" data-reveal className="h2 text-white">Let&apos;s scope it together.</h2>
            <ol className="flex flex-col gap-4">
              {["Tell us what you need", "A senior consultant replies within one working day", "Get a clear scope, timeline and fixed quote"].map((t, i) => (
                <li key={t} data-reveal className="flex items-baseline gap-4 text-base text-white/90">
                  <span className="font-mono text-xs text-[#9fd8f5]">0{i + 1}</span>{t}
                </li>
              ))}
            </ol>
          </div>
          <ScopeForm />
        </div>
      </section>
    </>
  );
}
