import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Rosette } from "@/components/brand";
import { Button } from "@/components/ui";
import { CheckMark } from "./_components/CheckMark";

export const metadata = {
  ...pageMeta({ title: "Message received", description: "Thank you for contacting GulfNext Digital. A senior consultant will reply within one working day.", path: "/thank-you" }),
  robots: { index: false, follow: true },
};

const steps = [
  { when: "● NOW", cls: "text-success", text: "Confirmation email sent" },
  { when: "WITHIN 24 H", cls: "text-accent", text: "A call to understand your goals" },
  { when: "WITHIN 5 DAYS", cls: "text-subtle", text: "Scope, timeline and quote" },
];

export default function ThankYouPage() {
  return (
    <section aria-labelledby="ty-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_40%_50%_at_50%_30%,var(--navy)_0%,var(--bg)_70%)] pb-24 pt-40 lg:pb-40 lg:pt-[200px]">
      <Rosette className="absolute left-1/2 top-[60px] size-[360px] -translate-x-1/2 opacity-10 lg:size-[520px]" />
      <div className="container-x relative flex flex-col items-center gap-10 text-center">
        <CheckMark />
        <div className="flex flex-col items-center gap-5">
          <h1 id="ty-title" data-reveal className="h1 text-fg">Message received.</h1>
          <p data-reveal className="lead text-body">A senior consultant will reply within one working day.</p>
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
          <Button href="/case-studies" variant="secondary" icon="none">Read a case study</Button>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-sm border border-[#1F6B4F] bg-[#0E3B2E] px-[26px] py-4 text-[15px] font-semibold text-[#4ADE80] transition-colors hover:border-[#4ADE80]">
            Chat on WhatsApp <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
