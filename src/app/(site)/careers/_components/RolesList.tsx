"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { L, localeFromPath } from "@/lib/i18n";
import { cityAr, jobTitleAr, jobTypeAr, teamAr } from "@/content/jobs.ar";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { jobs, teams, type Team } from "@/content/jobs";

export function RolesList() {
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const title = (s: string) => (ar ? jobTitleAr[s] ?? s : s);
  const [team, setTeam] = useState<Team | "all">("all");
  const list = team === "all" ? jobs : jobs.filter((j) => j.team === team);
  const filters: { id: Team | "all"; label: string; n: number }[] = [
    { id: "all", label: ar ? "جميع الفرق" : "All teams", n: jobs.length },
    ...teams.map((t) => ({ id: t, label: ar ? teamAr[t] : t, n: jobs.filter((j) => j.team === t).length })),
  ];

  return (
    <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-16">
      <div className="lg:w-[220px] lg:shrink-0">
        <p id="teams-label" className="pb-2.5 font-mono text-[11px] tracking-[0.14em] text-subtle">{ar ? "الفرق" : "TEAMS"}</p>
        <ul aria-labelledby="teams-label" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {filters.map((f) => {
            const on = f.id === team;
            return (
              <li key={f.id} className="shrink-0">
                <button type="button" aria-pressed={on} onClick={() => setTeam(f.id)}
                  className={clsx(ar ? "flex w-full items-center justify-between gap-4 rounded-sm px-3 py-2.5 text-start text-sm leading-[18px] transition-colors" : "flex w-full items-center justify-between gap-4 rounded-sm px-3 py-2.5 text-left text-sm leading-[18px] transition-colors",
                    on ? "bg-primary/[0.12] font-semibold text-accent" : "text-fg hover:bg-surface")}>
                  <span>{f.label}</span>
                  <span className={clsx("font-mono text-xs", on ? "text-accent" : "text-subtle")}>{f.n}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex-1">
        <p className="sr-only" aria-live="polite">{ar ? `عدد الوظائف المعروضة: ${list.length}` : `${list.length} roles shown`}</p>
        <ul className="border-t border-line-strong">
          {list.map((j) => (
            <li key={j.title} className="border-b border-line">
              <div className={clsx("group flex flex-col gap-3 py-6 md:flex-row md:items-center md:gap-0 md:py-[26px]", ar ? "md:pl-2" : "md:pr-2")}>
                <h3 className="flex-1 font-display text-[21px] font-bold leading-[26px] text-fg">
                  {j.href ? <Link href={L(j.href, locale)} className="transition-colors hover:text-accent">{title(j.title)}</Link> : title(j.title)}
                </h3>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-1 md:contents">
                  <span className="text-sm leading-[18px] text-muted md:w-40 md:shrink-0">{ar ? teamAr[j.team] : j.team}</span>
                  <span className="text-sm leading-[18px] text-muted md:w-[100px] md:shrink-0">{ar ? cityAr[j.city] : j.city}</span>
                  <span className="font-mono text-xs uppercase leading-4 text-subtle md:w-[90px] md:shrink-0">{ar ? jobTypeAr[j.type] ?? j.type : j.type}</span>
                </span>
                {j.href ? (
                  <Link href={L(j.href, locale)} aria-label={ar ? `عرض الوظيفة: ${title(j.title)}` : `View role: ${j.title}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent md:w-[150px] md:justify-end">
                    {ar ? "عرض الوظيفة" : "View role"} <ArrowRight aria-hidden className={ar ? "size-4 transition-transform rtl:-scale-x-100 group-hover:-translate-x-1" : "size-4 transition-transform group-hover:translate-x-1"} />
                  </Link>
                ) : (
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${j.title}`)}`} aria-label={ar ? `قدّم عبر البريد الإلكتروني: ${title(j.title)}` : `Apply by email: ${j.title}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent md:w-[150px] md:justify-end">
                    <Mail aria-hidden className="size-4" /> {ar ? "قدّم عبر البريد" : "Apply by email"}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
