import Image from "next/image";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { Button, Eyebrow } from "@/components/ui";

export const metadata = pageMeta({
  title: "Partner Programme",
  description: "Join the GulfNext Digital partner programme. Resell or refer Joya, Business Brain and Beto across the GCC. Commercial terms are discussed privately.",
  path: "/partners",
});

const types = ["System integrators", "IT distributors", "Management consultancies", "Cloud and hardware vendors", "Telecom operators", "Kiosk and AV integrators"];

const typeImg = ["/img/partner-si.webp", "/img/partner-dist.webp", "/img/partner-consult.webp", "/img/partner-cloud.webp", "/img/partner-telecom.webp", "/img/partner-kiosk.webp"];

const steps = [
  ["Apply", "Send us a short enquiry."],
  ["Talk to our team", "We discuss fit and commercial terms privately."],
  ["Get trained", "Sales and technical onboarding."],
  ["Close your first deal", "With our team beside you."],
];

export default function PartnersPage() {
  return (
    <>
      <section aria-labelledby="partner-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_80%_30%,var(--navy)_0%,var(--bg)_70%)] pb-24 pt-[140px] lg:pt-[170px]">
        <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>Partner programme</Eyebrow></div>
            <h1 id="partner-title" data-reveal className="h1 text-fg">Win more GCC deals, together.</h1>
            <p data-reveal className="lead max-w-[560px] text-body">You bring the client relationship. We bring our AI platforms and local engineers. Commercial terms are discussed privately.</p>
            <div data-reveal className="flex flex-wrap gap-3">
              <Button href="/contact?intent=partner">Apply to partner</Button>
              <Button href="/contact?intent=partner" variant="secondary" icon="none">Request the partner kit</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x pb-16"><Figure src="/img/pg-partners.webp" alt="Two business partners shaking hands across a meeting table in a Gulf office" /></div>

      <section aria-labelledby="who-title" className="section-y">
        <div className="container-x flex flex-col gap-16 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>Who we partner with</Eyebrow></div>
            <h2 id="who-title" data-reveal className="h2 text-fg">Built for these partners.</h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {types.map((t, i) => (
                <li key={t} data-reveal className="group relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={typeImg[i]} alt="" fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,31,58,0.9)_100%)]" />
                  <span className="absolute inset-x-3 bottom-3 text-[15px] leading-5 font-semibold text-white transition-transform duration-500 group-hover:-translate-y-1">{t}</span>
                </li>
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
