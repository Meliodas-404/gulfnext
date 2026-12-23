import { IndustryBands } from "@/components/IndustryBands";
import { IndustryFeatures } from "@/components/IndustryFeatures";
import { piCopy, betoIndustries } from "@/content/productIndustries";
import { BetoLoop } from "@/components/BetoLoop";
import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { betoCopy, betoScenarios, playerLabels } from "@/content/scenarios";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow, SectionHead } from "@/components/ui";
import { BetoHero } from "./_components/BetoHero";

const path = "/platforms/beto";
export const metadata = pageMeta({
  title: "Beto Private AI Cloud for GCC Enterprises",
  description: "Beto is a private AI cloud hosted in the Gulf, in your UAE or KSA cloud, or on your own servers. Your data, your models and your keys stay yours.",
  path,
});

const runs = [
  { img: "beto-run-hosted", tag: "A · HOSTED", title: "Hosted by us", desc: "We host and run it for you. Fastest way to start." },
  { img: "beto-run-cloud-gn", tag: "B · YOUR CLOUD", title: "In region cloud", desc: "Deployed in your own UAE or KSA cloud tenancy." },
  { img: "beto-run-dc", tag: "C · ON PREMISE", title: "Your data centre", desc: "Runs on your own servers, for regulated teams." },
];

const industries = [
  { img: "beto-ind-bank", title: "Banking", desc: "Compliance Q&A, KYC review" },
  { img: "beto-ind-gov", title: "Government", desc: "Sovereign AI on your own servers" },
  { img: "beto-ind-health", title: "Healthcare", desc: "Patient data kept on your servers" },
];

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Beto",
    applicationCategory: "BusinessApplication", operatingSystem: "Linux, Cloud, On premise",
    description: "Private AI cloud for enterprises, hosted by us, in region cloud or on premise.",
    url: `${site.url}${path}`, image: `${site.url}/img/logo-beto.webp`, inLanguage: ["ar", "en"],
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Platforms", item: `${site.url}/platforms` },
      { "@type": "ListItem", position: 3, name: "Beto", item: `${site.url}${path}` },
    ],
  },
];

const box = "rounded-sm border px-4 py-3 text-sm leading-[18px]";

export default function BetoPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <BetoHero />

      {/* Data path compare */}
      <section aria-labelledby="beto-compare" className="section-y">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>WHERE YOUR DATA GOES</Eyebrow>
            <h2 id="beto-compare" className="h2 text-fg">Public AI vs. Beto.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div data-reveal className="flex flex-col gap-7 rounded-sm border border-line p-6 md:p-10">
              <h3 className="font-mono text-xs tracking-[0.14em] text-subtle">PUBLIC AI TOOLS</h3>
              <div className="flex flex-wrap items-center gap-3" aria-label="Your files go to servers abroad, possibly for training">
                <span className={`${box} border-line-strong text-fg`}>Your files</span>
                <span aria-hidden className="font-mono text-sm text-danger">→ → →</span>
                <span className={`${box} border-dashed border-danger text-fg`}>Servers abroad</span>
                <span aria-hidden className="font-mono text-sm text-danger">→</span>
                <span className={`${box} border-dashed border-line-strong text-muted`}>Training?</span>
              </div>
              <ul className="flex flex-col gap-3 text-[15px] text-muted">
                <li>✕ Data leaves the UAE / KSA</li>
                <li>✕ Unclear retention and training use</li>
                <li>✕ One vendor&apos;s model, one vendor&apos;s price</li>
              </ul>
            </div>
            <div data-reveal className="flex flex-col gap-7 rounded-sm border border-primary bg-primary/[0.06] p-6 md:p-10">
              <h3 className="font-mono text-xs tracking-[0.14em] text-accent">BETO PRIVATE AI</h3>
              <div className="flex flex-wrap items-center gap-3" aria-label="Your files stay on your Beto">
                <span className={`${box} border-line-strong text-fg`}>Your files</span>
                <span aria-hidden className="font-mono text-sm text-accent">→</span>
                <span className={`${box} border-primary bg-primary font-semibold text-on-primary`}>Your Beto · our hosting or your servers</span>
              </div>
              <ul className="flex flex-col gap-3 text-[15px] text-fg">
                <li>✓ Data stays on the infrastructure you choose</li>
                <li>✓ Your data is not used to train shared models</li>
                <li>✓ Switch models with a setting, not a rebuild</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Where it runs */}
      <section aria-labelledby="beto-runs" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <SectionHead eyebrow="WHERE IT RUNS" title={<span id="beto-runs">Three ways to deploy.</span>} aside="The same Beto stack, wherever your rules say it has to live." />
          <ul className="grid gap-10 md:grid-cols-3 md:gap-4">
            {runs.map((r) => (
              <li key={r.tag} data-reveal className="group flex flex-col gap-4">
                <div className="relative h-[240px] overflow-hidden rounded-sm border border-line lg:h-[300px]">
                  <Image src={`/img/${r.img}.webp`} alt={`${r.title}: ${r.desc}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{r.tag}</span>
                <h3 className="font-display text-[22px] leading-7 font-bold text-fg">{r.title}</h3>
                <p className="text-sm leading-[22px] text-muted">{r.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ScenarioPlayer id="beto-scenarios" title={betoCopy.en.title} intro={betoCopy.en.intro} scenarios={betoScenarios.en} labels={playerLabels.en} />
      <IndustryBands id="beto-band" title="Where Beto works." more="Learn more" items={betoIndustries.en.map((x) => ({ id: x.id, name: x.label, desc: x.lead, href: `#beto-industries-${x.id}`, img: `/img/band-beto-${x.id}.webp` }))} />
      <IndustryFeatures id="beto-industries" title={piCopy.beto.en.title} intro={piCopy.beto.en.intro} tabsLabel={piCopy.beto.en.tabs} industries={betoIndustries.en} />
      {/* Knowledge hub demo */}
      <section id="knowledge" aria-labelledby="beto-kh" className="section-y">
        <div className="container-x flex flex-col items-center gap-12 lg:flex-row lg:gap-[72px]">
          <div data-reveal className="flex flex-col gap-6 lg:w-[480px] lg:shrink-0">
            <BetoLoop label="Beto, the private AI assistant, animated" className="size-28 rounded-full shadow-[0_20px_60px_rgba(241,98,34,0.35)] ring-1 ring-white/10 md:size-36" />
            <Eyebrow>KNOWLEDGE HUB</Eyebrow>
            <h2 id="beto-kh" className="h2 text-fg">Answers with sources.</h2>
            <p className="text-[17px] leading-7 text-muted">Reads your documents and cites the exact page.</p>
          </div>
          <div data-reveal className="flex w-full flex-1 flex-col gap-4 rounded-sm border border-line-strong bg-surface p-5 md:p-7" aria-label="Knowledge hub answer in Arabic with sources">
            <div className="flex justify-end">
              <p lang="ar" dir="rtl" className="rounded-sm bg-primary px-4 py-3 font-arabic text-base leading-6 text-on-primary">
                ما هي سياسة الإجازة السنوية للموظفين الجدد؟
              </p>
            </div>
            <div className="flex gap-3">
              <BetoLoop className="size-9 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-3 rounded-sm border border-line bg-bg p-4">
                <p lang="ar" dir="rtl" className="font-arabic text-[15px] leading-[26px] text-fg">
                  يستحق الموظف الجديد ٢٢ يوم عمل سنوياً بعد إكمال فترة التجربة البالغة ستة أشهر.
                </p>
                <ul className="flex flex-wrap justify-end gap-2" aria-label="Sources">
                  {["HR Policy 2026.pdf · p.14", "Offer Template AR.docx · §3"].map((s) => (
                    <li key={s} className="cursor-default rounded-sm border border-primary/40 px-2.5 py-1.5 font-mono text-[11px] text-accent transition-colors hover:border-primary hover:bg-primary/10">{s}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-mono text-[11px] text-subtle">
              <span>● ON PREMISE · DATA STAYED ON SITE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Industries + CTA */}
      <section aria-labelledby="beto-cta" className="flex flex-col gap-4 px-3 pb-3">
        <ul className="grid gap-4 sm:grid-cols-3" aria-label="Industries">
          {industries.map((d) => (
            <li key={d.title} data-reveal className="group relative flex h-[300px] flex-col justify-end gap-1.5 overflow-hidden rounded-sm p-6 lg:h-[360px]">
              <Image src={`/img/${d.img}.webp`} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0)_40%,rgba(5,7,13,0.92)_100%)]" />
              <h3 className="relative font-display text-[22px] leading-7 font-bold text-white">{d.title}</h3>
              <p className="relative text-[13px] leading-4 text-white/70">{d.desc}</p>
            </li>
          ))}
        </ul>
        <div data-reveal className="flex flex-col items-start gap-8 rounded-sm bg-[linear-gradient(120deg,#087A5F_0%,var(--navy-900)_100%)] p-8 md:flex-row md:items-center md:justify-between md:p-16">
          <h2 id="beto-cta" className="h2 max-w-[640px] text-white">Own your AI, from day one.</h2>
          <Button href="/contact" variant="light" size="lg">Book a briefing</Button>
        </div>
      </section>
    </>
  );
}
