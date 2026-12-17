"use client";
import Image from "next/image";
import { Figure } from "@/components/Figure";
import Link from "next/link";
import clsx from "clsx";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { featuredInsight as f, insightFilters, insights, matchesInsight, type InsightFilter } from "@/content/insights";

/** Insights heading, filter chips, featured guide and the filterable editorial index. */
export function InsightsIndex() {
  const [filter, setFilter] = useState<InsightFilter>("All");
  const list = insights.filter((i) => matchesInsight(i, filter));
  const showFeatured = filter === "All" || filter === f.category;

  return (
    <>
      <section aria-labelledby="insights-title" className="border-b border-line">
        <div className="container-x flex flex-col gap-8 pt-[140px] pb-12 lg:flex-row lg:items-end lg:justify-between lg:pt-[170px]">
          <div className="flex flex-col gap-6">
            <span data-reveal className="eyebrow">[ Insights ]</span>
            <h1 id="insights-title" data-reveal className="h1 text-fg">Gulf tech, explained.</h1>
          </div>
          <div data-reveal role="group" aria-label="Filter insights" className="flex shrink-0 flex-wrap gap-2">
            {insightFilters.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={clsx(
                  "inline-flex min-h-[44px] items-center rounded-sm px-4 py-2.5 text-sm whitespace-nowrap transition-colors duration-200",
                  filter === c.id ? "bg-primary font-semibold text-on-primary" : "border border-line-strong text-fg hover:border-primary hover:text-accent",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence initial={false}>
        {showFeatured && (
          <motion.section
            key="featured"
            aria-labelledby="featured-title"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <Link href={f.href} className="group container-x flex flex-col gap-10 py-12 lg:flex-row lg:items-center lg:gap-14 lg:py-16">
              <div className="relative aspect-[720/460] w-full shrink-0 overflow-hidden rounded-sm border border-line lg:w-[56%] lg:max-w-[720px]">
                <Image
                  src={f.image}
                  alt="Glossy 3D glass book representing the Arabic AI guide"
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-[22px]">
                <div className="flex gap-3">
                  <span className="rounded-sm bg-primary px-[9px] py-[5px] font-mono text-[11px] tracking-[0.14em] text-on-primary">FEATURED GUIDE</span>
                  <span className="py-[5px] font-mono text-[11px] tracking-[0.14em] text-subtle">{f.minutes} MIN READ</span>
                </div>
                <h2 id="featured-title" className="font-display text-[30px] leading-[36px] font-medium tracking-[-0.03em] text-fg transition-colors group-hover:text-accent md:text-[40px] md:leading-[46px]">
                  {f.title}
                </h2>
                <p className="text-base leading-[26px] text-muted">{f.excerpt}</p>
                <div className="flex items-center gap-3 pt-2 text-sm">
                  <span aria-hidden className="size-9 shrink-0 rounded-full border border-line-strong bg-surface-2" />
                  <span className="text-fg">{f.author}</span>
                  <span className="text-subtle">· <time dateTime={f.isoDate}>{f.date}</time></span>
                </div>
              </div>
            </Link>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="container-x pt-12"><Figure src="/img/pg-insights.webp" alt="A desk with a tablet showing a data chart, a notebook and Arabic coffee" ratio="aspect-[16/5]" /></div>
      <section aria-label="Latest articles" className="container-x flex flex-col gap-16 pt-12 pb-24 lg:flex-row lg:pb-40">
        <div className="flex-1 border-t border-line-strong">
          <motion.ul layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((a) => (
                <motion.li
                  key={a.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  {(() => {
                    const cls = "grid grid-cols-[auto_1fr_auto] items-center gap-x-6 gap-y-2 py-6 md:flex md:gap-8 md:py-7";
                    const body = (
                      <>
                        <span className="font-mono text-xs text-subtle md:w-[150px] md:shrink-0">{a.date}</span>
                        <span className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase md:w-[110px] md:shrink-0">{a.category}</span>
                        <span className="text-right font-mono text-xs text-subtle md:order-last">{a.href ? `${a.minutes} MIN` : "Coming soon"}</span>
                        <h3 className={clsx("col-span-3 font-display text-[20px] leading-7 font-bold text-fg md:flex-1 md:text-[22px]", a.href && "transition-colors group-hover:text-accent")}>{a.title}</h3>
                      </>
                    );
                    return a.href ? (
                      <Link href={a.href} className={clsx("group transition-colors hover:bg-surface", cls)}>{body}</Link>
                    ) : (
                      <div className={cls}>{body}</div>
                    );
                  })()}
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && <p className="py-10 text-muted">No articles in this topic yet.</p>}
        </div>

        <aside
          data-reveal
          aria-labelledby="report-title"
          className="flex min-h-[420px] w-full shrink-0 flex-col justify-between gap-10 rounded-sm bg-[linear-gradient(160deg,#0B7A75_0%,var(--navy-900)_100%)] p-9 lg:w-[360px]"
        >
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#F1EBDD]">[ ANNUAL REPORT ]</span>
          <div className="flex flex-col gap-4">
            <span aria-hidden className="font-display text-[96px] leading-[90px] font-extrabold tracking-[-0.05em] text-white">2027</span>
            <h2 id="report-title" className="font-display text-2xl leading-[30px] font-medium text-white">State of AI adoption in GCC enterprises</h2>
            <p className="text-sm leading-[22px] text-[#F1EBDD]">Survey of 300 leaders across the UAE, KSA and Qatar.</p>
            <Link
              href="/contact?intent=demo"
              className="group inline-flex min-h-[44px] w-fit items-center gap-2 rounded-sm bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#e6f4fc]"
            >
              Request the report
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
