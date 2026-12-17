"use client";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { jobs, teams, type Team } from "@/content/jobs";

export function RolesList() {
  const [team, setTeam] = useState<Team | "all">("all");
  const list = team === "all" ? jobs : jobs.filter((j) => j.team === team);
  const filters: { id: Team | "all"; label: string; n: number }[] = [
    { id: "all", label: "All teams", n: jobs.length },
    ...teams.map((t) => ({ id: t, label: t, n: jobs.filter((j) => j.team === t).length })),
  ];

  return (
    <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-16">
      <div className="lg:w-[220px] lg:shrink-0">
        <p id="teams-label" className="pb-2.5 font-mono text-[11px] tracking-[0.14em] text-subtle">TEAMS</p>
        <ul aria-labelledby="teams-label" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {filters.map((f) => {
            const on = f.id === team;
            return (
              <li key={f.id} className="shrink-0">
                <button type="button" aria-pressed={on} onClick={() => setTeam(f.id)}
                  className={clsx("flex w-full items-center justify-between gap-4 rounded-sm px-3 py-2.5 text-left text-sm leading-[18px] transition-colors",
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
        <p className="sr-only" aria-live="polite">{list.length} roles shown</p>
        <ul className="border-t border-line-strong">
          {list.map((j) => (
            <li key={j.title} className="border-b border-line">
              <div className="group flex flex-col gap-3 py-6 md:flex-row md:items-center md:gap-0 md:py-[26px] md:pr-2">
                <h3 className="flex-1 font-display text-[21px] font-bold leading-[26px] text-fg">
                  {j.href ? <Link href={j.href} className="transition-colors hover:text-accent">{j.title}</Link> : j.title}
                </h3>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-1 md:contents">
                  <span className="text-sm leading-[18px] text-muted md:w-40 md:shrink-0">{j.team}</span>
                  <span className="text-sm leading-[18px] text-muted md:w-[100px] md:shrink-0">{j.city}</span>
                  <span className="font-mono text-xs uppercase leading-4 text-subtle md:w-[90px] md:shrink-0">{j.type}</span>
                </span>
                {j.href ? (
                  <Link href={j.href} aria-label={`View role: ${j.title}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent md:w-[150px] md:justify-end">
                    View role <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${j.title}`)}`} aria-label={`Apply by email: ${j.title}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent md:w-[150px] md:justify-end">
                    <Mail aria-hidden className="size-4" /> Apply by email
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
