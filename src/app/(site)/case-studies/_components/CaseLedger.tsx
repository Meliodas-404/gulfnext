"use client";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { caseFilters, publishedCases, clientLabel, matchesCase, type CaseFilter } from "@/content/cases";
import { caseAr, caseFilterAr } from "@/content/cases.ar";
import { L, localeFromPath } from "@/lib/i18n";

const t = {
  en: { eyebrow: "[ Case studies ]", h1: "Measured results.", filter: "Filter case studies", results: "Case study results", result: "RESULT", project: "PROJECT", sector: "SECTOR", country: "COUNTRY", case: "CASE", read: "Read", soon: "Coming soon", empty: "No case studies in this filter yet." },
  ar: { eyebrow: "[ دراسات الحالة ]", h1: "نتائج قابلة للقياس.", filter: "تصفية دراسات الحالة", results: "نتائج دراسات الحالة", result: "النتيجة", project: "المشروع", sector: "القطاع", country: "الدولة", case: "الدراسة", read: "اقرأ", soon: "قريبًا", empty: "لا توجد دراسات حالة ضمن هذا التصنيف بعد." },
};

/** One shared column template so the header and every row line up. */
const cols = "md:grid-cols-[96px_120px_minmax(0,1fr)_140px_100px_120px]";
const chipBase = "inline-flex min-h-[44px] items-center rounded-sm px-4 py-2.5 text-sm whitespace-nowrap transition-colors duration-200";

/** Case studies heading with working filter chips and an animated results ledger. */
export function CaseLedger() {
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const s = t[locale];
  const [filter, setFilter] = useState<CaseFilter>("All");
  const visible = publishedCases.filter((c) => c.href && matchesCase(c, filter));

  return (
    <>
      <section aria-labelledby="cases-title" className="container-x pt-[140px] pb-10 lg:pt-[170px]">
        <span data-reveal className="eyebrow block">{s.eyebrow}</span>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h1 id="cases-title" data-reveal className="h1 text-fg">{s.h1}</h1>
          <div data-reveal role="group" aria-label={s.filter} className="flex flex-wrap gap-2">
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
                {ar ? caseFilterAr[f] : f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label={s.results} className="container-x pt-6 pb-24 lg:pb-40">
        <div className={clsx(cols, "hidden border-b border-line-strong py-3.5 font-mono text-[11px] tracking-[0.12em] text-subtle md:grid")}>
          <span className="col-span-2">{s.result}</span>
          <span>{s.project}</span>
          <span>{s.sector}</span>
          <span>{s.country}</span>
          <span className={ar ? "text-end" : "text-right"}>{s.case}</span>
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
                        <span className={clsx("font-display text-[40px] leading-none font-semibold md:text-[44px]", i === 0 && filter === "All" ? "text-accent" : "text-fg")}>{ar ? caseAr(c).result : c.result}</span>
                        <span className="col-span-2 flex flex-col gap-1 md:col-span-1">
                          <span className="font-display text-[20px] leading-7 font-semibold text-fg md:text-[22px]">{ar ? caseAr(c).title : c.title}</span>
                          <span className="text-sm text-muted">{ar ? caseAr(c).client : clientLabel(c)}</span>
                        </span>
                        <span className="text-sm text-muted">{ar ? caseAr(c).sector : c.sector}</span>
                        <span className="text-sm text-muted">{ar ? caseAr(c).country : c.country}</span>
                        <span className="col-span-2 flex justify-start md:col-span-1 md:justify-end">
                          {c.href ? (
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">{s.read} <ArrowRight aria-hidden className={clsx("size-4 transition-transform duration-300", ar ? "rtl:-scale-x-100 group-hover:-translate-x-1" : "group-hover:translate-x-1")} /></span>
                          ) : (
                            <span className={clsx("font-mono text-[11px] tracking-[0.08em] text-muted", ar ? "md:text-end" : "md:text-right")}>{s.soon}</span>
                          )}
                        </span>
                      </>
                    );
                    const cls = clsx(cols, "grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 py-6 md:py-6");
                    return c.href ? (
                      <Link href={L(c.href, locale)} className={clsx("group transition-colors hover:bg-surface", cls)}>{body}</Link>
                    ) : (
                      <div className={cls}>{body}</div>
                    );
                  })()}
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        {visible.length === 0 && <p className="py-10 text-muted">{s.empty}</p>}
      </section>
    </>
  );
}
