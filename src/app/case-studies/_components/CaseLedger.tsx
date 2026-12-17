"use client";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { caseFilters, cases, clientLabel, matchesCase, type CaseFilter } from "@/content/cases";

/** One shared column template so the header and every row line up. */
const cols = "md:grid-cols-[96px_120px_minmax(0,1fr)_140px_100px_120px]";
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
        <div className={clsx(cols, "hidden border-b border-line-strong py-3.5 font-mono text-[11px] tracking-[0.12em] text-subtle md:grid")}>
          <span className="col-span-2">RESULT</span>
          <span>PROJECT</span>
          <span>SECTOR</span>
          <span>COUNTRY</span>
          <span className="text-right">CASE</span>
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
                  {(() => {
                    const body = (
                      <>
                        <span className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-sm bg-sand-100 md:block">
                          <Image src={c.img} alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                        </span>
                        <span className={clsx("font-display text-[40px] leading-none font-semibold md:text-[44px]", i === 0 && filter === "All" ? "text-accent" : "text-fg")}>{c.result}</span>
                        <span className="col-span-2 flex flex-col gap-1 md:col-span-1">
                          <span className="font-display text-[20px] leading-7 font-semibold text-fg md:text-[22px]">{c.title}</span>
                          <span className="text-sm text-muted">{clientLabel(c)}</span>
                        </span>
                        <span className="text-sm text-muted">{c.sector}</span>
                        <span className="text-sm text-muted">{c.country}</span>
                        <span className="col-span-2 flex justify-start md:col-span-1 md:justify-end">
                          {c.href ? (
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">Read <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                          ) : (
                            <span className="font-mono text-[11px] tracking-[0.08em] text-muted md:text-right">Coming soon</span>
                          )}
                        </span>
                      </>
                    );
                    const cls = clsx(cols, "grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 py-6 md:py-6");
                    return c.href ? (
                      <Link href={c.href} className={clsx("group transition-colors hover:bg-surface", cls)}>{body}</Link>
                    ) : (
                      <div className={cls}>{body}</div>
                    );
                  })()}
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
