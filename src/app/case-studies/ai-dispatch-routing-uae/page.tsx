import Image from "next/image";
import { Figure } from "@/components/Figure";
import Link from "next/link";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Toc } from "../_components/Toc";
import { BeforeAfter } from "../_components/BeforeAfter";

export const metadata = pageMeta({
  title: "AI Dispatch Routing Case Study, Dubai",
  description: "How GulfNext Digital built an AI routing engine for a Jebel Ali logistics fleet: 38% less planning time, 21% lower fuel cost, live in 12 weeks.",
  path: "/case-studies/ai-dispatch-routing-uae",
});

const facts = [
  ["CLIENT", "A UAE logistics operator"],
  ["LOCATION", "Jebel Ali, Dubai"],
  ["SERVICES", "AI · Cloud · Software"],
  ["TIMELINE", "12 weeks"],
];

const results = [
  { value: 38, suffix: "%", text: "38%", label: "less planning time", hl: true },
  { value: 21, suffix: "%", text: "21%", label: "lower fuel cost" },
  { value: 97, suffix: "%", text: "97%", label: "on time delivery" },
  { value: 12, suffix: " wks", text: "12 wks", label: "from kickoff to live" },
];

const phases = [
  { when: "WEEKS 1 TO 3", title: "Data foundation", body: "TMS, GPS and orders unified on in region cloud." },
  { when: "WEEKS 4 TO 8", title: "AI routing engine", body: "Models trained on 2 years of UAE traffic and delivery windows." },
  { when: "WEEKS 9 TO 12", title: "Driver app & rollout", body: "Driver app in Arabic, English and Urdu with live rerouting." },
];

const summary = [
  ["Baseline", "600+ daily routes planned in spreadsheets, 8.0 planning hours a day"],
  ["Timeframe", "12 weeks from kickoff to live"],
  ["Result", "5.0 planning hours a day: 38% less planning time, 21% lower fuel cost, 97% on time delivery"],
];

const toc = [
  { id: "challenge", label: "The challenge" },
  { id: "approach", label: "Our approach" },
  { id: "before-after", label: "Before vs after" },
  { id: "whats-next", label: "What's next" },
];

const path = "/case-studies/ai-dispatch-routing-uae";

export default function CaseStudyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "38% faster dispatch with AI routing",
          description: metadata.description,
          image: [`${site.url}/img/case-control-room.webp`],
          about: "AI routing for a UAE logistics operator",
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
          mainEntityOfPage: `${site.url}${path}`,
        }}
      />
      <JsonLd data={crumbs([["Case studies", "/case-studies"], ["AI dispatch routing, UAE", path]])} />

      {/* Hero */}
      <section aria-labelledby="case-title" className="container-x flex flex-col gap-10 pt-[140px] lg:gap-12 lg:pt-[170px]">
        <nav aria-label="Breadcrumb" data-reveal>
          <ol className="flex items-center gap-2.5 text-sm">
            <li><Link href="/case-studies" className="text-muted transition-colors hover:text-accent">Case studies</Link></li>
            <li aria-hidden className="text-base text-subtle">/</li>
            <li aria-current="page" className="text-fg">Logistics · UAE</li>
          </ol>
        </nav>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20">
          <h1 id="case-title" data-reveal className="h1 flex-1 text-fg">38% faster dispatch with AI routing.</h1>
          <dl data-reveal className="w-full shrink-0 border-t border-line lg:w-[340px]">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.12em] text-subtle">{k}</dt>
                <dd className="text-right text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal className="group relative h-[300px] overflow-hidden rounded-sm border border-line md:h-[460px] lg:h-[620px]">
          <Image
            src="/img/case-control-room.webp"
            alt="Dubai logistics control room with live AI routing dashboards"
            fill
            priority
            sizes="(min-width: 1440px) 1288px, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </section>

      {/* Results band */}
      <section aria-label="Project results" className="container-x py-16 lg:py-20">
        <ul className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {results.map((r) => (
            <li key={r.label} data-reveal className={`flex flex-col gap-2 pl-6 ${r.hl ? "border-l-2 border-primary" : "border-l border-line"}`}>
              <span
                data-count={r.value}
                data-suffix={r.suffix}
                className={`font-display text-[40px] leading-[48px] font-bold md:text-[56px] md:leading-[68px] ${r.hl ? "text-accent" : "text-fg"}`}
              >
                {r.text}
              </span>
              <span className="text-[15px] leading-[18px] text-muted">{r.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Baseline, timeframe, result */}
      <section aria-labelledby="summary-h" className="container-x pb-16 lg:pb-20">
        <h2 id="summary-h" className="sr-only">Baseline, timeframe and result</h2>
        <dl data-reveal className="grid rounded-sm border border-line-strong bg-surface md:grid-cols-3">
          {summary.map(([k, v], i) => (
            <div key={k} className={`flex flex-col gap-2 p-6 md:p-7 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">{k}</dt>
              <dd className="text-[15px] leading-[22px] text-fg">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <div className="border-t border-line">
        <div className="container-x flex gap-20 pt-16 pb-24 lg:pt-20 lg:pb-40">
          <aside className="hidden w-[220px] shrink-0 lg:block">
            <Toc items={toc} title="On this page" />
          </aside>
          <div className="flex min-w-0 flex-1 flex-col gap-14">
            <section id="challenge" aria-labelledby="challenge-h" className="flex scroll-mt-32 flex-col gap-5">
              <h2 id="challenge-h" data-reveal className="h2 text-fg">The challenge</h2>
              <p data-reveal className="text-lg leading-[30px] text-body">600+ daily routes planned in spreadsheets. Every plan was outdated by 10 a.m.</p>
            </section>

            <section id="approach" aria-labelledby="approach-h" className="flex scroll-mt-32 flex-col gap-6">
              <h2 id="approach-h" data-reveal className="h2 text-fg">Our approach</h2>
              <ol className="grid border-t border-line md:grid-cols-3">
                {phases.map((p, i) => (
                  <li
                    key={p.when}
                    data-reveal
                    className={`flex flex-col gap-2.5 py-6 md:pt-6 md:pb-0 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-6" : ""} ${i < 2 ? "md:pr-6" : ""}`}
                  >
                    <span className="font-mono text-xs text-accent">{p.when}</span>
                    <h3 className="font-display text-lg leading-[22px] font-bold text-fg">{p.title}</h3>
                    <p className="text-sm leading-[22px] text-muted">{p.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <Figure src="/img/pg-case-logistics.webp" alt="Delivery trucks lined up at a logistics hub near Jebel Ali, Dubai, at dawn" ratio="aspect-[16/8]" sizes="(min-width:1024px) 860px, 100vw" />

            <section id="before-after" aria-label="Before vs after" className="scroll-mt-32">
              <BeforeAfter />
            </section>

            <section id="whats-next" aria-label="Client quote" className="scroll-mt-32">
              <figure data-reveal className="flex flex-col gap-5 border-t border-line pt-10">
                <blockquote className="font-display text-[24px] leading-[34px] font-semibold text-fg md:text-[30px] md:leading-[42px]">
                  “Our planners now spend their mornings handling exceptions, not building spreadsheets.”
                </blockquote>
                <figcaption className="text-sm text-muted">Head of Operations, a UAE logistics operator</figcaption>
              </figure>
            </section>
          </div>
        </div>
      </div>

      {/* More */}
      <nav aria-label="More from GulfNext Digital" className="flex flex-col gap-4 px-3 pb-3 md:flex-row">
        <Link href="/case-studies" className="group flex flex-1 flex-col gap-2.5 rounded-sm border border-line p-8 transition-colors hover:border-primary md:p-12">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span> ALL CASES
          </span>
          <span className="font-display text-[22px] leading-[30px] font-bold text-fg md:text-2xl">See all case studies</span>
        </Link>
        <Link href="/contact" className="group flex flex-1 flex-col gap-2.5 rounded-sm bg-primary-strong p-8 transition-[filter] hover:brightness-110 md:p-12">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F1EBDD]">
            NEXT STEP <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
          <span className="font-display text-[22px] leading-[30px] font-bold text-white md:text-2xl">Plan a similar project</span>
        </Link>
      </nav>
    </>
  );
}
