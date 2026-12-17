import clsx from "clsx";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { Button, Eyebrow } from "@/components/ui";

export const metadata = pageMeta({
  title: "Partner Programme for GCC Resellers",
  description: "Join the GulfNext Digital partner programme. Resell or refer Joya, Business Brain and Beto across the GCC, with margins by tier and local engineers beside you.",
  path: "/partners",
});

const stats = [
  { label: "Margin on platform resale¹", value: "up to 30%", accent: true },
  { label: "Referral fee per signed deal", value: "10%", count: 10, suffix: "%" },
  { label: "Partner manager response", value: "24 h" },
];

const tiers = [
  { name: "Referral", sub: "Introduce" },
  { name: "Reseller", sub: "Sell and support" },
  { name: "Strategic", sub: "Build together" },
];

type Cell = string | boolean;
const rows: [string, Cell, Cell, Cell][] = [
  ["Revenue share", "10% fee", "up to 30% margin¹", "Joint P&L²"],
  ["Sales and demo kit", true, true, true],
  ["Dedicated partner manager", false, true, true],
  ["Technical training and certification", false, true, true],
  ["Joint tenders and co branded launches", false, false, true],
];

const types = ["System integrators", "IT distributors", "Management consultancies", "Cloud and hardware vendors", "Telecom operators", "Kiosk and AV integrators"];

const steps = [
  ["Apply", "Five minute form."],
  ["Meet your partner manager", "Within 24 hours."],
  ["Get trained", "Sales and technical onboarding."],
  ["Close your first deal", "With our team beside you."],
];

function CellView({ v, strong }: { v: Cell; strong?: boolean }) {
  if (v === true) return <><span aria-hidden className="text-accent">✓</span><span className="sr-only">Included</span></>;
  if (v === false) return <><span aria-hidden className="text-subtle">·</span><span className="sr-only">Not included</span></>;
  return <span className={strong ? "font-semibold text-accent" : "text-muted"}>{v}</span>;
}

export default function PartnersPage() {
  return (
    <>
      <section aria-labelledby="partner-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_80%_30%,var(--navy)_0%,var(--bg)_70%)] pb-24 pt-[140px] lg:pt-[170px]">
        <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>Partner programme</Eyebrow></div>
            <h1 id="partner-title" data-reveal className="h1 text-fg">Win more GCC deals, together.</h1>
            <p data-reveal className="lead max-w-[560px] text-body">You bring the client relationship. We bring proven AI platforms and local engineers.</p>
            <div data-reveal className="flex flex-wrap gap-3">
              <Button href="/contact?intent=partner">Apply to partner</Button>
              <Button href="/contact?intent=partner" variant="secondary" icon="none">Request the partner kit</Button>
            </div>
          </div>
          <dl className="flex w-full flex-col border-t border-line lg:w-[420px] lg:shrink-0">
            {stats.map((s) => (
              <div key={s.label} data-reveal className="flex items-baseline justify-between gap-4 border-b border-line py-5">
                <dt className="text-sm leading-[18px] text-muted">{s.label}</dt>
                <dd className={clsx("font-display text-[32px] font-bold leading-10", s.accent ? "text-accent" : "text-fg")}
                  {...(s.count ? { "data-count": s.count, "data-suffix": s.suffix } : {})}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="container-x pb-16"><Figure src="/img/pg-partners.webp" alt="Two business partners shaking hands across a meeting table in a Gulf office" /></div>

      <section aria-labelledby="tiers-title" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>Partner tiers</Eyebrow>
            <h2 id="tiers-title" className="h2 text-fg">Pick your level.</h2>
          </div>
          <div data-reveal className="relative w-full max-w-full min-w-0 overflow-x-auto rounded-sm border border-line-strong bg-bg" tabIndex={0} role="region" aria-labelledby="tiers-title">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Partner tier benefits compared</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="w-[30%] px-7 py-6 align-middle font-mono text-[11px] font-normal tracking-[0.12em] text-subtle">BENEFIT</th>
                  {tiers.map((t, i) => (
                    <th key={t.name} scope="col" className="px-2 py-3 align-middle font-normal">
                      <span className={clsx("flex flex-col gap-1 rounded-sm px-4 py-3", i === 2 && "bg-primary-strong")}>
                        <span className={clsx("font-display text-xl font-bold leading-6", i === 2 ? "text-white" : "text-fg")}>{t.name}</span>
                        <span className={clsx("text-[13px] leading-4", i === 2 ? "text-[#F1EBDD]" : "text-muted")}>{t.sub}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, ...cells], r) => (
                  <tr key={label} className={clsx("transition-colors hover:bg-surface", r < rows.length - 1 && "border-b border-line")}>
                    <th scope="row" className="px-7 py-[18px] text-[15px] font-normal leading-[18px] text-fg">{label}</th>
                    {cells.map((c, i) => (
                      <td key={i} className={clsx("px-6 py-[18px] text-[15px] leading-[18px]", i === 2 && "bg-primary/[0.06]")}>
                        <CellView v={c} strong={i === 2} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol aria-label="Notes" className="flex flex-col gap-1.5 text-[13px] leading-5 text-muted">
            <li>¹ Margins depend on platform, deal size and partner tier; confirmed in the partner agreement.</li>
            <li>² Joint P&amp;L: for agreed strategic projects, we and the partner share the revenue and costs of the project on terms set in the partner agreement.</li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="who-title" className="section-y">
        <div className="container-x flex flex-col gap-16 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>Who we partner with</Eyebrow></div>
            <h2 id="who-title" data-reveal className="h2 text-fg">Built for these partners.</h2>
            <ul data-reveal className="flex flex-wrap gap-2.5">
              {types.map((t) => (
                <li key={t} className="rounded-sm border border-line-strong px-[18px] py-3 text-[15px] leading-[18px] text-fg transition-colors hover:border-primary hover:text-accent">{t}</li>
              ))}
            </ul>
          </div>
          <ol aria-label="How to become a partner" className="flex w-full flex-col border-t border-line lg:w-[520px] lg:shrink-0">
            {steps.map(([t, d], i) => (
              <li key={t} data-reveal className="flex gap-6 border-b border-line py-6 transition-colors hover:bg-surface">
                <span aria-hidden className="w-10 shrink-0 font-display text-[28px] font-bold leading-[34px] text-accent">{i + 1}</span>
                <span className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[19px] font-bold leading-6 text-fg">{t}</h3>
                  <span className="text-sm leading-[18px] text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
