import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { featuredInsight as f } from "@/content/insights";
import { Toc } from "../../case-studies/_components/Toc";
import { ReadingProgress, ShareButtons } from "../_components/ArticleClient";

const path = "/insights/arabic-ai-2027";

export const metadata = pageMeta({
  title: "Arabic AI in 2027: What GCC Enterprises Should Deploy",
  description: "A CIO guide to Arabic AI in the UAE and KSA: Gulf dialect tuning, PDPL data residency, private vs public models and where to start.",
  path,
  image: f.image,
});

const toc = [
  { id: "takeaways", label: "Key takeaways" },
  { id: "dialects", label: "Why dialects matter" },
  { id: "residency", label: "Data residency" },
  { id: "models", label: "Private vs public models" },
  { id: "start", label: "Where to start" },
];

const takeaways = [
  "Gulf dialects need tuned models, not MSA only.",
  "PDPL makes in region hosting the safe default.",
  "Start with one high volume use case, then scale.",
];

const compare = [
  ["Data location", "Abroad", "Your servers"],
  ["Gulf dialect tuning", "Limited", "Full"],
  ["Cost at scale", "Per call, rising", "Fixed, predictable"],
];

const steps = ["Pick one high volume Arabic use case.", "Pilot on in region or private infrastructure.", "Measure, tune on dialect, then scale."];

const related = [
  { cat: "COMPLIANCE", title: "UAE PDPL vs KSA PDPL: the checklist", href: "/insights" },
  { cat: "AI", title: "Digital humans at the front desk", href: "/insights" },
];

function SectionTitle({ n, id, children }: { n: string; id: string; children: string }) {
  return (
    <h2 id={id} data-reveal className="font-display text-[28px] leading-[36px] font-medium tracking-[-0.02em] text-fg md:text-[34px] md:leading-[42px]">
      <span className="mr-3 align-middle font-mono text-base font-normal tracking-normal text-accent">{n}</span>
      {children}
    </h2>
  );
}

export default function ArticlePage() {
  const url = `${site.url}${path}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: f.title,
          description: f.excerpt,
          image: [`${site.url}${f.image}`],
          datePublished: f.isoDate,
          dateModified: f.isoDate,
          author: { "@type": "Person", name: f.author, jobTitle: f.authorRole },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
          mainEntityOfPage: url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Insights", item: `${site.url}/insights` },
            { "@type": "ListItem", position: 2, name: "Arabic AI in 2027", item: url },
          ],
        }}
      />

      <article aria-labelledby="article-title">
        <header className="container-x flex flex-col items-center gap-7 pt-[140px] pb-14 lg:pt-[170px]">
          <nav aria-label="Breadcrumb" data-reveal>
            <ol className="flex items-center gap-3 text-sm">
              <li><Link href="/insights" className="text-muted transition-colors hover:text-accent">Insights</Link></li>
              <li aria-hidden className="text-base text-subtle">/</li>
              <li aria-current="page" className="font-mono text-[11px] tracking-[0.14em] text-accent">AI · GUIDE</li>
            </ol>
          </nav>
          <h1 id="article-title" data-reveal className="h2 max-w-[960px] text-center text-fg">{f.title}</h1>
          <div data-reveal className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-sm">
            <span aria-hidden className="size-10 shrink-0 rounded-full border border-line-strong bg-surface-2" />
            <span className="text-fg">{f.author}, {f.authorRole}</span>
            <span className="text-subtle"><time dateTime={f.isoDate}>{f.date}</time> · {f.minutes} min read</span>
          </div>
          <div data-reveal className="relative mt-5 h-[260px] w-full overflow-hidden rounded-sm border border-line md:h-[400px] lg:h-[520px]">
            <Image src={f.image} alt="Glossy 3D glass book with Arabic AI guide" fill priority sizes="(min-width: 1440px) 1288px, 100vw" className="object-cover object-[50%_40%]" />
          </div>
        </header>

        <ReadingProgress>
          <div className="container-x flex gap-12 pt-10 pb-24 lg:pb-40">
            <aside className="hidden w-[200px] shrink-0 lg:block">
              <Toc items={toc} title="Contents">
                <ShareButtons path={path} title={f.title} />
              </Toc>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col gap-7 xl:max-w-[720px]">
              <section id="takeaways" aria-label="Key takeaways" data-reveal className="flex scroll-mt-32 flex-col gap-3.5 rounded-sm border-l-2 border-primary bg-surface p-6 md:p-7">
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">KEY TAKEAWAYS</span>
                <ul className="flex flex-col gap-3.5">
                  {takeaways.map((t) => (
                    <li key={t} className="text-[17px] leading-[26px] text-fg">› {t}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="dialects" className="flex scroll-mt-32 flex-col gap-7 pt-9">
                <SectionTitle n="01" id="dialects">Why dialects matter</SectionTitle>
                <p data-reveal className="text-[17px] leading-[30px] text-body md:text-[19px] md:leading-8">
                  Customers in Dubai, Riyadh and Kuwait speak differently. A model trained only on Modern Standard Arabic misses intent and sounds unnatural. Tuning on local speech closes that gap.
                </p>
                <blockquote data-reveal className="border-l-2 border-primary py-3 pl-7 font-display text-[22px] leading-[32px] font-semibold text-accent md:text-[28px] md:leading-10">
                  “If your AI can&apos;t speak Khaleeji, your customers will notice in one sentence.”
                </blockquote>
              </section>

              <section aria-labelledby="residency" className="flex scroll-mt-32 flex-col gap-7 pt-9">
                <SectionTitle n="02" id="residency">Data residency</SectionTitle>
                <p data-reveal className="text-[17px] leading-[30px] text-body md:text-[19px] md:leading-8">
                  UAE and KSA PDPL restrict where personal data can go. Private or in region AI removes the cross border question entirely.
                </p>
                <div data-reveal className="flex flex-col gap-6 rounded-sm border border-line-strong p-7 sm:flex-row sm:gap-8">
                  <div className="flex flex-1 flex-col gap-1.5">
                    <span data-count="68" data-suffix="%" className="font-display text-5xl leading-[58px] font-bold text-accent">68%</span>
                    <span className="text-sm text-muted">of GCC leaders require in region data</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 border-t border-line pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
                    <span data-count="3" data-suffix="x" className="font-display text-5xl leading-[58px] font-bold text-fg">3x</span>
                    <span className="text-sm text-muted">better intent accuracy with dialect tuning</span>
                  </div>
                </div>
              </section>

              <section aria-labelledby="models" className="flex scroll-mt-32 flex-col gap-6 border-t border-line pt-9">
                <SectionTitle n="03" id="models">Private vs public models</SectionTitle>
                <div data-reveal className="overflow-x-auto rounded-sm border border-line-strong">
                  <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-[18px]">
                    <caption className="sr-only">Public vs private AI models compared</caption>
                    <thead className="bg-surface">
                      <tr className="border-b border-line-strong font-mono text-[11px] tracking-[0.12em]">
                        <th scope="col" className="w-[37%] px-5 py-3.5 font-normal text-subtle">FACTOR</th>
                        <th scope="col" className="px-5 py-3.5 font-normal text-subtle">PUBLIC</th>
                        <th scope="col" className="px-5 py-3.5 font-normal text-accent">PRIVATE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compare.map(([k, pub, priv]) => (
                        <tr key={k} className="border-b border-line transition-colors last:border-b-0 hover:bg-surface">
                          <th scope="row" className="px-5 py-4 font-normal text-fg">{k}</th>
                          <td className="px-5 py-4 text-muted">{pub}</td>
                          <td className="px-5 py-4 text-accent">{priv}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section aria-labelledby="start" className="flex scroll-mt-32 flex-col gap-5 border-t border-line pt-9">
                <SectionTitle n="04" id="start">Where to start</SectionTitle>
                <ol className="flex flex-col gap-5">
                  {steps.map((s, i) => (
                    <li key={s} data-reveal className="flex items-center gap-4 rounded-sm bg-surface px-5 py-[18px]">
                      <span className="w-7 shrink-0 font-display text-[22px] leading-7 font-bold text-accent">{i + 1}</span>
                      <span className="text-base text-fg">{s}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="lg:hidden">
                <ShareButtons path={path} title={f.title} />
              </div>

              <div data-reveal className="mt-6 flex flex-col gap-5 rounded-sm border border-line p-6 transition-colors hover:border-primary sm:flex-row sm:items-center">
                <span aria-hidden className="size-14 shrink-0 rounded-full border border-line-strong bg-surface-2" />
                <div className="flex flex-1 flex-col gap-1">
                  <span className="font-display text-[17px] leading-[22px] font-bold text-fg">{f.author}</span>
                  <span className="text-sm text-muted">{f.authorRole}, GulfNext Digital · Dubai</span>
                </div>
                <Link href="/contact" className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent">
                  Talk to the author <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            <aside aria-labelledby="read-next" className="hidden w-[260px] shrink-0 flex-col gap-4 xl:flex">
              <h2 id="read-next" className="font-mono text-[11px] font-normal tracking-[0.14em] text-subtle">READ NEXT</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.title} className="border-t border-line">
                    <Link href={r.href} className="group flex flex-col gap-2 py-5">
                      <span className="font-mono text-[11px] text-accent">{r.cat}</span>
                      <span className="font-display text-[17px] leading-6 font-bold text-fg transition-colors group-hover:text-accent">{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="group flex flex-col gap-3.5 rounded-sm bg-primary-strong p-6 transition-[filter] hover:brightness-110">
                <span className="font-display text-[19px] leading-[26px] font-bold text-white">Plan your Arabic AI rollout.</span>
                <span className="text-sm font-semibold text-white">
                  Book a 30 min call <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </aside>
          </div>
        </ReadingProgress>
      </article>
    </>
  );
}
