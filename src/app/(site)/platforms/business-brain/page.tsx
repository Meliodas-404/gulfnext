import { IndustryBands } from "@/components/IndustryBands";
import { WatchtowerReal } from "@/components/WatchtowerReal";
import { watchtowerReal } from "@/content/scenarios";
import { IndustryFeatures } from "@/components/IndustryFeatures";
import { piCopy, bbIndustries } from "@/content/productIndustries";
import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { bbCopy, bbScenarios, playerLabels } from "@/content/scenarios";
import Image from "next/image";
import clsx from "clsx";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, SectionHead } from "@/components/ui";
import { IndustryModes } from "./_components/IndustryModes";

const path = "/platforms/business-brain";
export const metadata = pageMeta({
  title: "AI Business Operating System for the GCC",
  description: "Business Brain is an AI business operating system for sales, finance and operations. Arabic and English, VAT ready, priced in AED and SAR for GCC teams.",
  path,
});

const outcomes = [
  { title: "Low stock alerts", desc: "The Brain spots low stock across branches before shelves go empty." },
  { title: "Cash collected, not chased", desc: "Automatic, polite payment reminders." },
  { title: "VAT ready books", desc: "VAT ready ledgers that reconcile as you trade." },
  { title: "Approvals from your phone", desc: "POs, discounts and leave, approved from your phone." },
];

const steps = [
  { title: "Agents read the ledger", desc: "Every sale, bill and stock move, live." },
  { title: "They propose, with reasons", desc: "“Reorder 200 units, Al Quoz branch runs out Thursday.”" },
  { title: "You make the call", desc: "Approve, edit or reject, nothing moves without you." },
];

const apps = [
  { img: "bb-app-orb", title: "Business Owner", desc: "The owner's view of the whole company." },
  { img: "bb-app-brain", title: "Ask", desc: "Ask anything in Arabic or English, get answers from your ledger." },
  { img: "bb-app-field", title: "Business Field", desc: "Sales officers: visits, orders and collections on the road." },
  { img: "bb-app-counter", title: "Business Counter", desc: "Point of sale for every branch, VAT invoices included." },
  { img: "bb-app-saathi", title: "Business Saathi", desc: "The staff companion: attendance, leave and tasks." },
  { img: "bb-app-console", title: "Business Console", desc: "Admin, roles, devices and company settings." },
  { img: "bb-app-gateway", title: "Business Gateway", desc: "One sign in and one set of permissions for every app, partner system or AI assistant.", wide: true },
];

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Business Brain",
    applicationCategory: "BusinessApplication", operatingSystem: "iOS, Android, Web",
    description: "AI business operating system for sales, finance and operations. Arabic and English, priced in AED and SAR.",
    url: `${site.url}${path}`, image: `${site.url}/img/bb-orb-256.webp`, inLanguage: ["ar", "en"],
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Platforms", item: `${site.url}/platforms` },
      { "@type": "ListItem", position: 3, name: "Business Brain", item: `${site.url}${path}` },
    ],
  },
];

export default function BusinessBrainPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero: photo backdrop, always dark, white text */}
      <section aria-labelledby="bb-hero" className="relative overflow-hidden bg-navy-900">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div data-drift className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/img/bb-hero-ring.webp" alt="" fill priority sizes="100vw" className="object-cover object-top" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0.75)_0%,rgba(5,7,13,0.85)_60%,var(--navy-900)_100%)]" />
        </div>
        <div className="container-x relative flex flex-col items-center gap-8 pt-[130px] text-center lg:pt-[150px]">
          <Image src="/img/bb-orb-256.webp" alt="" width={88} height={88} className="size-[72px] animate-[spin_30s_linear_infinite] lg:size-[88px]" />
          <span className="font-mono text-xs tracking-[0.16em] text-primary">BUSINESS BRAIN · AI BUSINESS OPERATING SYSTEM</span>
          <h1 id="bb-hero" className="h1 text-white">Do more.<br />Spend less.</h1>
          <p className="lead max-w-[620px] text-[#F1EBDD]">The AI business operating system for sales, finance and operations. Arabic and English, priced in AED and SAR.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/contact">Book a demo</Button>
            <Button href="/contact?intent=demo" variant="ghost" icon="none">Request pricing</Button>
          </div>
          <div data-reveal className="relative mt-6 aspect-[380/600] w-[300px] md:w-[380px]">
            <Image src="/img/bb-shot-home.webp" alt="Business Brain home screen showing sales, cash and stock" fill sizes="380px" className="object-contain object-top drop-shadow-[0_30px_60px_rgba(67,178,229,0.25)]" />
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section aria-label="Features" className="border-y border-line">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <li key={o.title} data-reveal className={clsx("flex flex-col gap-3.5 border-line px-6 py-10 transition-colors hover:bg-surface md:px-10 md:py-11", i < 3 && "lg:border-r", i % 2 === 0 && "sm:border-r", i < 2 && "border-b lg:border-b-0", i === 2 && "max-sm:border-b")}>
              <h3 className="font-display text-xl leading-6 font-bold text-fg">{o.title}</h3>
              <p className="text-sm leading-[22px] text-muted">{o.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Agents flow */}
      <section aria-labelledby="bb-agents" className="section-y">
        <div className="container-x flex flex-col items-center gap-14 lg:flex-row lg:justify-between lg:gap-[72px] xl:pr-[160px]">
          <div className="flex w-full flex-col gap-10 lg:w-[500px] lg:shrink-0">
            <div data-reveal className="flex flex-col gap-5">
              <Eyebrow>AI AGENTS</Eyebrow>
              <h2 id="bb-agents" className="h2 text-fg">Agents chase.<br />You decide.</h2>
            </div>
            <ol className="flex flex-col border-b border-line">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal className="flex gap-5 border-t border-line py-[22px] transition-colors hover:bg-surface">
                  <span className="w-7 shrink-0 font-mono text-[13px] text-accent">0{i + 1}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-[19px] leading-6 font-bold text-fg">{s.title}</h3>
                    <p className="text-sm leading-[18px] text-muted">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="relative aspect-[400/640] w-full max-w-[400px] shrink-0">
            <Image src="/img/bb-shot-agents.webp" alt="Agent proposals waiting for approval in Business Brain" fill sizes="400px" className="object-contain object-top drop-shadow-[0_30px_60px_rgba(11,31,58,0.25)]" />
          </div>
        </div>
      </section>

      {/* App suite */}
      <section aria-labelledby="bb-suite" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <SectionHead eyebrow="THE SUITE" title={<span id="bb-suite">Every team gets its own app.</span>} aside="Seven apps. One ledger. Every role." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {apps.map((a) => (
              <li key={a.title} data-reveal className={clsx("group flex flex-col gap-4 rounded-sm p-7", a.wide ? "bg-primary-strong sm:col-span-2" : "border border-line-strong bg-bg transition-colors hover:border-primary")}>
                <Image src={`/img/${a.img}.webp`} alt="" width={56} height={56} className="size-14 rounded-sm transition-transform duration-300 group-hover:scale-105" />
                <h3 className={clsx("font-display text-xl leading-6 font-bold", a.wide ? "text-white" : "text-fg")}>{a.title}</h3>
                <p className={clsx("text-sm leading-[22px]", a.wide ? "text-[#F1EBDD]" : "text-muted")}>{a.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Command centre */}
      <section aria-labelledby="bb-command" className="section-y relative overflow-hidden">
        <Image src="/img/bb-backdrop.webp" alt="" fill sizes="100vw" aria-hidden className="object-cover opacity-20" />
        <div className="container-x relative flex flex-col items-center gap-6 text-center">
          <div data-reveal className="flex flex-col items-center gap-6">
            <Eyebrow>COMMAND CENTRE</Eyebrow>
            <h2 id="bb-command" className="h2 max-w-[700px] text-fg">Every branch. One screen.</h2>
            <p className="max-w-[560px] text-lg leading-7 text-muted">Live sales, cash and stock for every site.</p>
          </div>
          <div data-reveal className="relative mt-8 aspect-[1240/620] w-full max-w-[1240px] overflow-hidden rounded-sm border border-line-strong">
            <Image src="/img/bb-shot-command.webp" alt="Business Brain command centre dashboard with live branch sales, cash and stock" fill sizes="(min-width: 1440px) 1240px, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </section>

      {/* For developers */}
      <section aria-labelledby="bb-dev" className="border-t border-line py-16">
        <div className="container-x flex flex-col gap-4 lg:flex-row lg:gap-20">
          <h2 id="bb-dev" className="font-mono text-xs tracking-[0.16em] text-accent lg:w-[440px] lg:shrink-0">FOR DEVELOPERS</h2>
          <p className="max-w-[720px] text-[15px] leading-6 text-muted">
            Business Gateway connects other systems through REST APIs, webhooks, server sent events (SSE), WebSocket, the Model Context Protocol (MCP) for AI assistants, and SDKs. Full technical details are shared during onboarding.
          </p>
        </div>
      </section>

      <WatchtowerReal c={watchtowerReal.en} />
      <ScenarioPlayer id="bb-scenarios" title={bbCopy.en.title} intro={bbCopy.en.intro} scenarios={bbScenarios.en} labels={playerLabels.en} />
      <IndustryBands id="bb-band" title="Where Business Brain works." more="Learn more" items={bbIndustries.en.map((x) => ({ id: x.id, name: x.label, desc: x.lead, href: `#bb-industries-${x.id}`, img: `/img/band-bb-${x.id}.webp` }))} />
      <IndustryFeatures id="bb-industries" title={piCopy.bb.en.title} intro={piCopy.bb.en.intro} tabsLabel={piCopy.bb.en.tabs} industries={bbIndustries.en} />
      {/* Industry modes + CTA */}
      <section aria-labelledby="bb-industry" className="p-3">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex flex-col gap-8 rounded-sm border border-line p-6 md:p-14 lg:flex-[1.2]">
            <div data-reveal className="flex flex-col gap-8">
              <Eyebrow>SHAPED TO YOUR INDUSTRY</Eyebrow>
              <h2 id="bb-industry" className="h2 text-fg">Pick your industry. Get your modules.</h2>
            </div>
            <IndustryModes />
          </div>
          <div data-reveal className="flex flex-col justify-between gap-12 rounded-sm bg-[linear-gradient(160deg,#0F6FA6_0%,var(--navy-900)_100%)] p-6 md:p-14 lg:flex-1">
            <Image src="/img/bb-orb-256.webp" alt="" width={72} height={72} className="size-[72px]" />
            <div className="flex flex-col gap-6">
              <p className="h2 text-white">See your company in one brain.</p>
              <p className="text-base leading-[26px] text-[#F1EBDD]">30 minutes, using your own data.</p>
              <div><Button href="/contact" variant="light">Book a demo</Button></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
