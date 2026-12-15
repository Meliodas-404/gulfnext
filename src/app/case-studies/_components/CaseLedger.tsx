"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { caseFilters, cases, matchesCase, type CaseFilter } from "@/content/cases";

const chipBase = "inline-flex min-h-[44px] items-center rounded-sm px-4 py-2.5 text-sm whitespace-nowrap transition-colors duration-200";

/** Case studies heading with working filter chips and an animated results ledger. */
export function CaseLedger() {
  const [filter, setFilter] = useState<CaseFilter>("All");
  const visible = cases.filter((c) => matchesCase(c, filter));

  return (
    <>
      <section aria-labelledby="cases-title" className="container-x pt-[140px] pb-10 lg:pt-[170px]">
        <span data-reveal className="eyebrow block">[ Case studies ]</span>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h1 id="cases-title" data-reveal className="h1 text-fg">Measured results.</h1>
          <div data-reveal role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
            {caseFilters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={clsx(
                  chipBase,
                  filter === f ? "bg-primary font-semibold text-on-primary" : "border border-line-strong text-fg hover:border-primary hover:text-accent",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Case study results" className="container-x pt-6 pb-24 lg:pb-40">
        <div className="hidden border-b border-line-strong py-3.5 font-mono text-[11px] tracking-[0.12em] text-subtle md:flex">
          <span className="w-[200px] shrink-0">RESULT</span>
          <span className="flex-1">PROJECT</span>
          <span className="w-[160px] shrink-0">SECTOR</span>
          <span className="w-[120px] shrink-0">COUNTRY</span>
          <span className="w-10 shrink-0" />
        </div>
        <LayoutGroup>
          <motion.ul layout className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((c, i) => (
                <motion.li
                  key={c.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    href={c.href}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-6 transition-colors hover:bg-surface md:flex md:py-8"
                  >
                    <span
                      className={clsx(
                        "font-display text-[40px] leading-[48px] font-bold md:w-[200px] md:shrink-0 md:text-[48px] md:leading-[58px]",
                        i === 0 && filter === "All" ? "text-accent" : "text-fg",
                      )}
                    >
                      {c.result}
                    </span>
                    <ArrowRight aria-hidden className="size-5 text-accent transition-transform duration-300 group-hover:translate-x-1 md:order-last md:w-10 md:shrink-0" />
                    <span className="col-span-2 font-display text-[20px] leading-7 font-bold text-fg md:flex-1 md:text-[22px]">{c.title}</span>
                    <span className="text-sm text-muted md:w-[160px] md:shrink-0">{c.sector}</span>
                    <span className="text-right text-sm text-muted md:w-[120px] md:shrink-0 md:text-left">{c.country}</span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        {visible.length === 0 && <p className="py-10 text-muted">No case studies in this filter yet.</p>}
      </section>
    </>
  );
}
