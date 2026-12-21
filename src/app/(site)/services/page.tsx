import Image from "next/image";
import { HeroImage } from "@/components/HeroImage";
import { Figure } from "@/components/Figure";
import clsx from "clsx";
import { FileCheck, Clock, Users, Wrench, ShieldCheck, Zap } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, practices as sitePractices } from "@/lib/site";
import { TechIcon } from "@/components/TechIcon";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, TextLink } from "@/components/ui";
import { PracticeTabs } from "./_components/PracticeTabs";
import { practiceIcons } from "./_components/practiceIcons";
import { Faq } from "./_components/Faq";
import { ScopeForm } from "./_components/ScopeForm";

export const metadata = pageMeta({
  title: "Software, AI, Cloud and Security Services",
  description:
    "Software development, Arabic AI, in region cloud, cybersecurity and dedicated remote teams for GCC enterprises, with fixed cost, time and material or AMC terms.",
  path: "/services",
});

type PracticeId = (typeof sitePractices)[number]["id"];
type Copy = { title: string; body: string; items: string[]; img?: string; alt?: string };

const copy: Record<PracticeId, Copy> = {
  software: {
    title: "Software that speaks your market.",
    body: "Apps and enterprise systems, RTL ready, linked to UAE Pass, Nafath and local payments.",
    items: ["Web and mobile apps", "ERP and CRM platforms", "Ecommerce and portals", "API and system integration", "UX and UI design in Arabic and English", "Legacy modernisation"],
    img: "/img/practice-software.webp", alt: "Glass laptop and phone showing enterprise app screens",
  },
  ai: {
    title: "AI that works in Arabic.",
    body: "Agents, digital humans and automations trained on your own data, fluent in Gulf Arabic and English, and deployed safely.",
    items: ["AI agents and copilots", "Digital humans and kiosks", "Arabic NLP, OCR and speech", "Workflow automation (RPA)", "Predictive analytics", "Private LLM deployment"],
    img: "/img/practice-ai.webp", alt: "Glossy glass AI head with a glowing neural brain",
  },
  cloud: {
    title: "Cloud that stays in region.",
    body: "Move to in region cloud or private servers, with costs, uptime and data residency under control.",
    items: ["Cloud migration", "UAE and KSA data residency", "DevOps and CI/CD", "Kubernetes and containers", "Private GPU infrastructure", "FinOps and cost control"],
    img: "/img/practice-cloud.webp", alt: "Glossy blue server rack under a glass cloud",
  },
  security: {
    title: "Security you can prove.",
    body: "Assess, protect and monitor, aligned with UAE IA, NCA ECC and UAE and KSA PDPL requirements.",
    items: ["Security assessments", "Penetration testing", "Security monitoring (SOC)", "PDPL and NCA compliance", "Identity and access (IAM)", "Incident response"],
    img: "/img/practice-security.webp", alt: "Glass padlock inside a protective dome",
  },
  teams: {
    title: "Your team, extended.",
    body: "Specialists who join your sprints, your tools and your working hours. You lead the work; we handle hiring and retention.",
    items: ["Software engineers", "Project managers", "UI and UX designers", "Data and BI specialists", "QA engineers", "DevOps engineers"],
    img: "/img/svc-teams-glass.webp", alt: "Glass icon of three people standing together as a team",
  },
};

const practices = sitePractices.map((p) => ({ id: p.id, name: p.name, label: p.name.toUpperCase(), ...copy[p.id] }));

const tech = [
  { title: "Languages and frameworks", items: ["TypeScript", "JavaScript", "Python", "Java", "C# and .NET", "PHP", "React", "Next.js", "Angular", "Node.js", "Laravel", "Django"] },
  { title: "Mobile", items: ["Flutter", "React Native", "Native iOS (Swift)", "Native Android (Kotlin)"] },
  { title: "Cloud, DevOps and security", items: ["Docker", "Kubernetes", "AWS", "Microsoft Azure", "Google Cloud", "CI/CD pipelines", "WAF"] },
  { title: "Data and analytics", items: ["PostgreSQL", "SQL Server", "MongoDB", "Data warehouses", "ETL pipelines", "Power BI", "Machine learning"] },
];

const models = [
  { icon: FileCheck, title: "Fixed cost projects", body: "A short discovery, then an agreed scope, timeline and fixed quote. Best when requirements are clear." },
  { icon: Clock, title: "Time and material", body: "Pay for the hours worked, billed monthly. Best when scope will change as you learn." },
  { icon: Users, title: "Dedicated team", body: "Engineers, designers and analysts who work only on your product, inside your sprints." },
  { icon: Wrench, title: "Maintenance and support (AMC)", body: "An annual contract for fixes, updates, monitoring and small enhancements after launch." },
];

const stepImg = ["/img/step-discover.webp", "/img/step-pilot.webp", "/img/step-deploy.webp", "/img/step-scale.webp"];

const steps = [
  { n: "01", t: "Discover", d: "A short call to map your goals and constraints." },
  { n: "02", t: "Pilot", d: "A working pilot on your own content, in Arabic and English." },
  { n: "03", t: "Deploy", d: "In region cloud or on premise, integrated with your systems." },
  { n: "04", t: "Scale", d: "Ongoing support, tuning and new use cases." },
];

const faqs = [
  { q: "Can you work with our existing systems?", a: "Yes. We integrate with SAP, Oracle, Microsoft Dynamics, Salesforce, UAE Pass, Nafath and national e invoicing systems, using their official APIs where available." },
  { q: "Do you offer fixed price projects?", a: "Yes. After a short discovery we agree a clear scope, timeline and fixed quote. Time and material work and dedicated teams are billed monthly." },
  { q: "Which compliance frameworks do you cover?", a: "We design for UAE IA, NCA ECC, central bank cloud rules, and UAE and KSA PDPL, with data hosted in region when required." },
  { q: "Can you provide a dedicated team?", a: "Yes. We provide dedicated engineers, project managers, UI and UX designers, and data and BI specialists who work in your sprints and report to your lead." },
  { q: "How do you protect our code and data?", a: "We sign an NDA before any detailed discussion, and the contract assigns the intellectual property for work we build for you to your company." },
  { q: "What support do you offer after launch?", a: "A maintenance and support contract (AMC) covering fixes, updates, monitoring and small enhancements, with response times agreed in writing." },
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
  name: p.name,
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
        <div className="relative flex min-h-[640px] flex-col justify-end overflow-hidden rounded-sm bg-navy-900 px-5 pt-32 pb-16 md:px-10 lg:h-[680px] lg:px-16">
          <div className="absolute inset-0 overflow-hidden" aria-hidden>
            <div data-drift className="absolute -inset-y-[10%] inset-x-0">
              <HeroImage name="services-hero-riyadh" position="70% 40%" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-900)_95%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_60%,transparent)_50%,color-mix(in_oklab,var(--navy-900)_10%,transparent)_85%)] max-md:bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_55%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_75%,transparent)_55%,color-mix(in_oklab,var(--navy-900)_92%,transparent)_100%)]" />
          </div>
          <div className="relative flex max-w-[760px] flex-col gap-6">
            <h1 id="services-title" data-reveal className="h1 text-white">Software, AI, cloud, security and dedicated teams for Gulf enterprises</h1>
            <p data-reveal className="lead max-w-[580px] text-white/85">Five practices, in Arabic and English, hosted in region.</p>
          </div>
        </div>
      </section>

      <div className="relative">
        <PracticeTabs />

        {practices.map((p, i) => {
          const Icon = practiceIcons[p.id];
          return (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="group scroll-mt-28">
              <div className={clsx("container-x grid gap-8 py-16 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:py-20 lg:grid-cols-[380px_1fr] lg:gap-16 lg:group-hover:-translate-y-1", i > 0 && "border-t border-line")}>
                <div data-reveal className="flex flex-col gap-5">
                  <span className="flex size-16 items-center justify-center rounded-sm border border-line bg-surface text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden className="icon-draw size-8" strokeWidth={1.5} />
                  </span>
                  <p className="font-display text-lg font-semibold text-fg">{p.name}</p>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-[0_24px_60px_rgba(11,31,58,0.15)]">
                    <Image src={`/img/home-practice-${p.id}.webp`} alt="" fill sizes="(min-width:1024px) 380px, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  </div>
                </div>
                <div className="flex min-w-0 flex-col gap-7">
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
                    <TextLink href={`/services/${p.id}`}>{`Explore ${p.name.toLowerCase()}`}</TextLink>
                    <TextLink href="#scope">Scope a {p.id === "teams" ? "team" : "project"}</TextLink>
                    <TextLink href="#engagements" className="text-body!">See engagement models</TextLink>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Technology */}
      <section id="technology" aria-labelledby="tech-title" className="section-y mt-16 scroll-mt-24 bg-navy-900">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex max-w-[760px] flex-col gap-5">
            <h2 id="tech-title" className="h2 text-white">The stack we build on.</h2>
            <p className="text-[17px] leading-7 text-white/80">Proven, widely supported tools, so your team can maintain what we deliver.</p>
          </div>
          <div data-reveal>
            <Figure src="/img/pg-services-technology.webp" alt="A developer workstation with code and a Kubernetes dashboard on two monitors" ratio="aspect-[16/6]" className="bg-navy-700" />
          </div>
          <div className="grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 md:grid-cols-2">
            {tech.map((g) => (
              <div key={g.title} data-reveal className="flex flex-col gap-5 bg-navy-900 p-8">
                <h3 className="font-display text-xl font-bold text-white">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 rounded-sm border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-white/90 transition-colors hover:border-white/35 hover:bg-white/[0.08]"><TechIcon name={t} />{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section id="engagements" aria-labelledby="engage-title" className="section-y scroll-mt-24 bg-sand-100">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>ENGAGEMENT MODELS</Eyebrow>
            <h2 id="engage-title" className="h2 text-fg">Engage the way you need.</h2>
          </div>
          <Figure src="/img/pg-services-engagements.webp" alt="An Emirati, a Gulf Arab and a South Asian colleague planning a project in a Dubai office" ratio="aspect-[16/6]" />
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {models.map((m) => (
              <li key={m.title} data-reveal className="group flex flex-col gap-4 bg-surface p-8 transition-colors hover:bg-surface-2">
                <m.icon aria-hidden className="size-7 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                <h3 className="pt-4 font-display text-xl font-bold text-fg">{m.title}</h3>
                <p className="text-base leading-6 text-muted">{m.body}</p>
              </li>
            ))}
          </ul>
          <ul data-reveal className="flex flex-col gap-4 text-base text-body md:flex-row md:gap-10">
            <li className="flex items-center gap-3"><ShieldCheck aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.6} />NDA before detail, and the IP for work we build is yours.</li>
            <li className="flex items-center gap-3"><Zap aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.6} />Fast onboarding into your tools and sprints.</li>
          </ul>
        </div>
      </section>

      {/* Four steps */}
      <section aria-labelledby="steps-title" className="section-y">
        <div className="container-x flex flex-col gap-14">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>FROM DEMO TO LIVE</Eyebrow>
            <h2 id="steps-title" className="h2 text-fg">How a project moves from the first call to a live service</h2>
          </div>
          <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.n} data-reveal className="group flex flex-col gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={stepImg[i]} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <span className="absolute start-4 top-4 rounded-sm bg-navy-900/80 px-2.5 py-1 font-display text-sm font-semibold text-white backdrop-blur">{s.n}</span>
                </div>
                <div className="flex flex-col gap-2 border-t-2 border-line pt-4 transition-colors duration-300 group-hover:border-primary">
                  <h3 className="font-display text-xl font-bold text-fg">{s.t}</h3>
                  <p className="text-base leading-6 text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="section-y bg-sand-100">
        <div className="container-x grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-20">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title" className="h2 text-fg">Common questions.</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Scope form */}
      <section id="scope" aria-labelledby="scope-title" className="relative scroll-mt-24 overflow-hidden bg-navy-900 py-24 lg:py-28">
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center lg:gap-20">
          <div className="flex flex-col gap-7">
            <h2 id="scope-title" data-reveal className="h2 text-white">Let&apos;s scope it together.</h2>
            <ol className="flex flex-col gap-4">
              {["Tell us what you need", "A senior person replies within one working day", "Get a clear scope, timeline and quote"].map((t) => (
                <li key={t} data-reveal className="flex items-center gap-4 text-base text-white/90">
                  <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-[#43B2E5]" />{t}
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
