import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Toc } from "../_components/Toc";
import { BeforeAfter } from "../_components/BeforeAfter";

export const metadata = pageMeta({
  title: "AI Dispatch Routing in Dubai: 38% Faster | Case Study",
  description: "How GulfNext Digital built an AI routing engine for a Jebel Ali logistics fleet: 38% less planning time, 21% lower fuel cost, live in 12 weeks.",
  path: "/case-studies/ai-dispatch-routing-uae",
});

const facts = [
  ["CLIENT", "Client name"],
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
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Case studies", item: `${site.url}/case-studies` },
            { "@type": "ListItem", position: 2, name: "AI dispatch routing, UAE", item: `${site.url}${path}` },
          ],
        }}
      />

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

            <section id="before-after" aria-label="Before vs after" className="scroll-mt-32">
              <BeforeAfter />
            </section>

            <section id="whats-next" aria-label="Client quote" className="scroll-mt-32">
              <figure data-reveal className="flex flex-col gap-5 border-t border-line pt-10">
                <blockquote className="font-display text-[24px] leading-[34px] font-semibold text-fg md:text-[30px] md:leading-[42px]">
                  “Our planners now spend their mornings handling exceptions, not building spreadsheets.”
                </blockquote>
                <figcaption className="text-sm text-muted">Client name · Head of Operations</figcaption>
              </figure>
            </section>
          </div>
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="More case studies" className="flex flex-col gap-4 px-3 pb-3 md:flex-row">
        <Link href="/case-studies" className="group flex flex-1 flex-col gap-2.5 rounded-sm border border-line p-8 transition-colors hover:border-primary md:p-12">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span> PREVIOUS
          </span>
          <span className="font-display text-[22px] leading-[30px] font-bold text-fg md:text-2xl">Bilingual commerce · Qatar</span>
        </Link>
        <Link href="/case-studies" className="group flex flex-1 flex-col gap-2.5 rounded-sm bg-primary-strong p-8 transition-[filter] hover:brightness-110 md:p-12">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#A9D8F2]">
            NEXT CASE <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
          <span className="font-display text-[22px] leading-[30px] font-bold text-white md:text-2xl">PDPL in 90 days · KSA banking</span>
        </Link>
      </nav>
    </>
  );
}
