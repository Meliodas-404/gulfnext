"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Eye, MessageSquare, TrendingUp, TrendingDown, AlertTriangle, PackageSearch, CheckCircle2 } from "lucide-react";

export type WatchtowerCopy = {
  title: string; intro: string; note: string;
  steps: [string, string, string, string];
  tabWatch: string; tabAsk: string;
  head: string; range: string;
  kpis: { label: string; value: string; delta: string; up: boolean }[];
  days: string[]; values: number[]; chartLabel: string;
  branchesTitle: string; branches: { name: string; share: number; delta: string; up: boolean }[];
  alertsTitle: string; alerts: { kind: "down" | "stock"; text: string }[];
  chat: { from: "user" | "ai" | "event"; text: string }[];
  ceo: string; assistant: string;
};

/**
 * A CEO's view of last week: Watchtower shows the numbers, then the same question in chat.
 * Plays on its own; hovering or choosing a step takes over.
 */
export function WatchtowerDemo({ c }: { c: WatchtowerCopy }) {
  const [step, setStep] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % 4), step === 3 ? 6500 : 4200);
    return () => clearTimeout(t);
  }, [step, hold, seen]);

  const ask = step >= 2;
  const max = Math.max(...c.values);
  const shown = step === 2 ? 2 : step === 3 ? c.chat.length : 0;

  return (
    <section aria-labelledby="bb-watchtower" className="section-y bg-navy-900 text-white">
      <div className="container-x flex flex-col gap-10">
        <div data-reveal className="flex max-w-[760px] flex-col gap-4">
          <h2 id="bb-watchtower" className="h2 text-white">{c.title}</h2>
          <p className="text-[17px] leading-7 text-white/75">{c.intro}</p>
        </div>

        <ol className="grid grid-cols-2 gap-2 md:grid-cols-4" aria-label="Steps">
          {c.steps.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => { setStep(i); setHold(true); }} aria-current={i === step ? "step" : undefined}
                className={clsx("flex w-full flex-col gap-2 rounded-sm border p-4 text-start transition-colors", i === step ? "border-[#0BB58C] bg-[#0BB58C]/10" : "border-white/15 hover:border-white/40")}>
                <span className="h-0.5 w-full overflow-hidden rounded bg-white/15">
                  <span key={`${i}-${step}`} className={clsx("block h-full bg-[#0BB58C]", i < step ? "w-full" : i === step ? (hold ? "w-full" : "wt-progress") : "w-0")} />
                </span>
                <span className="text-[13px] text-white/60">0{i + 1}</span>
                <span className="text-[15px] leading-5 font-semibold">{s}</span>
              </button>
            </li>
          ))}
        </ol>

        <div ref={box} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
          className="overflow-hidden rounded-[14px] border border-white/15 bg-[#0F2230] shadow-[0_60px_120px_rgba(11,181,140,0.35)]">
          {/* window bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" /></div>
            <div className="flex rounded-full bg-white/5 p-1 text-[13px]">
              <button type="button" onClick={() => { setStep(1); setHold(true); }} className={clsx("flex items-center gap-1.5 rounded-full px-3 py-1.5", !ask ? "bg-[#0BB58C] font-semibold text-navy-900" : "text-white/70")}><Eye aria-hidden className="size-4" />{c.tabWatch}</button>
              <button type="button" onClick={() => { setStep(3); setHold(true); }} className={clsx("flex items-center gap-1.5 rounded-full px-3 py-1.5", ask ? "bg-[#0BB58C] font-semibold text-navy-900" : "text-white/70")}><MessageSquare aria-hidden className="size-4" />{c.tabAsk}</button>
            </div>
            <span className="hidden text-[12px] text-white/50 sm:block">{c.range}</span>
          </div>

          <div className="relative min-h-[520px]">
            {/* Watchtower */}
            <div className={clsx("grid gap-4 p-4 transition-opacity duration-500 md:p-6 lg:grid-cols-[1.6fr_1fr]", ask ? "pointer-events-none absolute inset-0 opacity-0" : "opacity-100")} aria-hidden={ask}>
              <div className="flex flex-col gap-4">
                <p className="text-[13px] tracking-[0.08em] text-white/60">{c.head}</p>
                <div className="grid grid-cols-3 gap-3">
                  {c.kpis.map((k) => (
                    <div key={k.label} className="rounded-sm border border-white/10 bg-white/[0.03] p-3 md:p-4">
                      <p className="text-[12px] text-white/60">{k.label}</p>
                      <p className="mt-1 font-display text-[20px] font-semibold md:text-[26px]">{k.value}</p>
                      <p className={clsx("mt-1 flex items-center gap-1 text-[12px]", k.up ? "text-emerald-400" : "text-rose-400")}>{k.up ? <TrendingUp aria-hidden className="size-3.5" /> : <TrendingDown aria-hidden className="size-3.5" />}{k.delta}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 flex-col gap-3 rounded-sm border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[13px] text-white/70">{c.chartLabel}</p>
                  <div className="flex h-[200px] items-end gap-2 md:gap-3" role="img" aria-label={c.chartLabel}>
                    {c.values.map((v, i) => {
                      const low = v === Math.min(...c.values);
                      return (
                        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                          <div className={clsx("w-full rounded-t-sm transition-[height] duration-700 ease-[cubic-bezier(.16,1,.3,1)]", low ? "bg-rose-400/80" : v === max ? "bg-[#0BB58C]" : "bg-[#0BB58C]/45")}
                            style={{ height: seen && step >= 1 ? `${(v / max) * 100}%` : "4%", transitionDelay: `${i * 70}ms` }} />
                          <span className="text-[11px] text-white/55">{c.days[i]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                  <p className="mb-3 text-[13px] text-white/70">{c.branchesTitle}</p>
                  <ul className="flex flex-col gap-3">
                    {c.branches.map((b, i) => (
                      <li key={b.name} className="flex flex-col gap-1.5">
                        <span className="flex justify-between text-[13px]"><span>{b.name}</span><span className={b.up ? "text-emerald-400" : "text-rose-400"}>{b.delta}</span></span>
                        <span className="h-1.5 overflow-hidden rounded bg-white/10"><span className="block h-full rounded bg-[#0BB58C] transition-[width] duration-700" style={{ width: seen && step >= 1 ? `${b.share}%` : "0%", transitionDelay: `${300 + i * 90}ms` }} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                  <p className="mb-3 text-[13px] text-white/70">{c.alertsTitle}</p>
                  <ul className="flex flex-col gap-2.5">
                    {c.alerts.map((a, i) => (
                      <li key={a.text} className={clsx("flex gap-2.5 rounded-sm p-2.5 text-[13px] leading-5 transition-[opacity,transform] duration-500", a.kind === "down" ? "bg-rose-500/10" : "bg-amber-500/10", seen && step >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")} style={{ transitionDelay: `${700 + i * 200}ms` }}>
                        {a.kind === "down" ? <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-rose-400" /> : <PackageSearch aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-400" />}
                        {a.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Ask */}
            <div className={clsx("flex flex-col justify-end gap-3 p-4 transition-opacity duration-500 md:p-8", ask ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0")} aria-hidden={!ask}>
              <ol key={step} className="mx-auto flex w-full max-w-[720px] flex-col gap-3" aria-live="polite">
                {c.chat.slice(0, shown).map((m, i) => (
                  <li key={i} style={{ ["--d" as string]: `${(step === 3 ? Math.max(0, i - 2) : i) * 0.9}s` }}
                    className={clsx("scenario-msg max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-6",
                      m.from === "user" && "self-end rounded-ee-sm bg-[#0BB58C] text-navy-900",
                      m.from === "ai" && "self-start rounded-es-sm border border-white/15 bg-white/5",
                      m.from === "event" && "flex items-center gap-2 self-center rounded-full bg-emerald-500/15 px-4 py-2 text-[13px] text-emerald-300")}>
                    {m.from === "event" && <CheckCircle2 aria-hidden className="size-4" />}
                    {m.from !== "event" && <span className="mb-0.5 block text-[11px] tracking-[0.08em] opacity-70">{m.from === "user" ? c.ceo : c.assistant}</span>}
                    {m.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="text-xs text-white/50">{c.note}</p>
      </div>
    </section>
  );
}
