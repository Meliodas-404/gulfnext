import { Mail } from "lucide-react";
import { site } from "@/lib/site";

export const applyHref = `mailto:${site.email}?subject=${encodeURIComponent("Application: Senior AI Engineer, Arabic NLP")}`;

const meta = [["LOCATION", "Dubai, UAE"], ["TYPE", "Full time"], ["SALARY", "Competitive, tax free"]];

/** Primary apply link: opens an email to the hiring inbox with the role in the subject. */
export function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a href={applyHref}
      className={`group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-primary px-[26px] py-3.5 text-[15px] font-semibold text-on-primary transition-[filter] hover:brightness-110 ${className}`}>
      <Mail aria-hidden className="size-4" /> Apply by email
    </a>
  );
}

export function ApplyCard() {
  return (
    <aside aria-label="Apply for this role" data-reveal className="w-full rounded-sm border border-line-strong bg-surface p-6 md:p-8 lg:sticky lg:top-28 lg:w-[400px] lg:shrink-0">
      <div className="flex flex-col gap-5">
        <dl className="border-t border-line">
          {meta.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line py-3.5">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-subtle">{k}</dt>
              <dd className="text-right text-sm leading-[18px] text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <ApplyButton className="w-full" />
        <p className="text-center text-xs leading-4 text-muted">Send your CV as a PDF to {site.email}.</p>
      </div>
    </aside>
  );
}
