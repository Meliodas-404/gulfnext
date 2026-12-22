import { HeroPhoto } from "@/components/HeroPhoto";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Button } from "@/components/ui";
import { CheckMark } from "./_components/CheckMark";
import { ConversionPing } from "./_components/ConversionPing";

export const metadata = {
  ...pageMeta({ title: "Thank You: Your Message Is With Our Team", description: "Thank you for contacting GulfNext Digital. A senior person replies within one working day. Meanwhile, read our case studies or return to the home page.", path: "/thank-you" }),
  robots: { index: false, follow: true },
};

const steps = [
  { when: "● NOW", cls: "text-success", text: "Your message is with our team" },
  { when: "WITHIN 1 WORKING DAY", cls: "text-accent", text: "A senior person replies" },
  { when: "WITHIN 5 DAYS", cls: "text-subtle", text: "Scope, timeline and quote" },
];

export default function ThankYouPage() {
  return (
    <section aria-labelledby="ty-title" className="isolate on-photo relative overflow-hidden pb-24 pt-40 lg:pb-40 lg:pt-[200px]">
      <HeroPhoto src="/img/home-cta-riyadh.webp" />
      <ConversionPing />
      <div className="container-x relative flex flex-col items-center gap-10 text-center">
        <CheckMark />
        <div className="flex flex-col items-center gap-5">
          <h1 id="ty-title" data-reveal className="h1 text-fg">Message received.</h1>
          <p data-reveal className="lead text-body">Next step: a senior person replies within one working day.</p>
        </div>
        <ol data-reveal className="grid w-full max-w-[960px] grid-cols-1 rounded-sm border border-line-strong bg-surface text-left md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.text} className={`flex flex-col gap-2.5 p-7 ${i < 2 ? "border-b border-line md:border-b-0 md:border-r" : ""}`}>
              <span className={`font-mono text-[11px] tracking-[0.14em] ${s.cls}`}>{s.when}</span>
              <span className="font-display text-lg font-bold leading-[22px] text-fg">{s.text}</span>
            </li>
          ))}
        </ol>
        <div data-reveal className="flex flex-wrap justify-center gap-3">
          <Button href="/" icon="none">Back to Home</Button>
          <Button href="/case-studies" variant="secondary" icon="none">Read case studies</Button>
          {site.whatsapp && (
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-sm border border-[#0F6FA6] bg-[#0E3B2E] px-[26px] py-4 text-[15px] font-semibold text-[#4ADE80] transition-colors hover:border-[#4ADE80]">
              Chat on WhatsApp <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
