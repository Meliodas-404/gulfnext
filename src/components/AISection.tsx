"use client";
import { Button } from "@/components/ui";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Bot, Languages, UserRound, ServerCog, Workflow, type LucideIcon } from "lucide-react";
import { AIOrb } from "@/components/AIOrb";

type Cap = { t: string; d: string; q: string; a: string };
type T = { tag: string; title: string; lead: string; caps: Cap[]; a: [string, string]; b: [string, string]; you: string; ai: string; rtl?: boolean };

const icons: LucideIcon[] = [Bot, Languages, UserRound, ServerCog, Workflow];

/** Typewriter that restarts when the text changes. */
function useTyped(text: string, run: boolean) {
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (!run) { setN(text.length); return; }
    setN(0);
    const id = window.setInterval(() => setN((x) => { if (x >= text.length) { window.clearInterval(id); return x; } return x + 2; }), 24);
    return () => window.clearInterval(id);
  }, [text, run]);
  return text.slice(0, n);
}

/**
 * GulfNext AI: a capability list on one side, a "control lens" on the other with the orb at its
 * core and the capabilities orbiting it. The active capability lights its node and plays a sample.
 */
export function AISection({ t }: { t: T }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLElement>(null);
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => { setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || hold || !motionOk) return;
    const id = window.setTimeout(() => setI((x) => (x + 1) % t.caps.length), 5200);
    return () => window.clearTimeout(id);
  }, [i, seen, hold, motionOk, t.caps.length]);

  const cap = t.caps[i];
  const answer = useTyped(cap.a, seen && motionOk);
  const n = t.caps.length;

  return (
    <section ref={box} aria-labelledby="ai-title" className="relative isolate overflow-hidden bg-[#050d1a] text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_80%_55%,rgba(15,111,166,0.35)_0%,transparent_70%)] rtl:bg-[radial-gradient(ellipse_50%_60%_at_20%_55%,rgba(15,111,166,0.35)_0%,transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.25] [background-image:linear-gradient(rgba(67,178,229,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(67,178,229,0.08)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />

      <div className="container-x section-y flex flex-col gap-14">
        {/* Header: title on one side, lead and actions on the other */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-5">
            <h2 id="ai-title" className="h2 max-w-[640px] text-white">{t.title}</h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[17px] leading-7 text-white/72">{t.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={t.a[1]}>{t.a[0]}</Button>
              <Button href={t.b[1]} variant="ghost" icon="none">{t.b[0]}</Button>
            </div>
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16" onPointerLeave={() => setHold(false)}>
          {/* Capabilities */}
          <ol className="flex flex-col border-t border-white/12">
            {t.caps.map((c, k) => {
              const Icon = icons[k % icons.length];
              const on = k === i;
              return (
                <li key={c.t} className="border-b border-white/12">
                  <button type="button" onClick={() => { setI(k); setHold(true); }} onPointerEnter={(e) => { if (e.pointerType === "mouse") { setI(k); setHold(true); } }} aria-pressed={on}
                    className="group flex w-full items-start gap-4 py-5 text-start">
                    <span className={clsx("grid size-11 shrink-0 place-items-center rounded-sm border transition-all duration-500", on ? "border-[#43B2E5] bg-[#43B2E5] text-navy-900 shadow-[0_0_24px_rgba(67,178,229,0.45)]" : "border-white/15 text-[#7cc9ee]")}>
                      <Icon aria-hidden className="size-5" strokeWidth={1.7} />
                    </span>
                    <span className="flex flex-1 flex-col gap-1">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[12px] text-white/40">0{k + 1}</span>
                        <span className={clsx("font-display text-[20px] leading-7 font-semibold transition-colors", on ? "text-white" : "text-white/60 group-hover:text-white")}>{c.t}</span>
                      </span>
                      <span className={clsx("grid text-[15px] leading-6 text-white/65 transition-[grid-template-rows,opacity] duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}><span className="overflow-hidden">{c.d}</span></span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Control lens: orb core with capabilities in orbit */}
          <div className="relative mx-auto aspect-square w-full max-w-[600px]">
            <div aria-hidden className="absolute inset-[6%] rounded-full border border-white/10" />
            <div aria-hidden className="absolute inset-[18%] rounded-full border border-dashed border-[#43B2E5]/25" />
            <AIOrb className="absolute inset-[22%]" />
            <div className={clsx("absolute inset-[6%]", motionOk && "ai-orbit")}>
              {t.caps.map((c, k) => {
                const ang = (k / n) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + 50 * Math.cos(ang), y = 50 + 50 * Math.sin(ang);
                const Icon = icons[k % icons.length];
                const on = k === i;
                return (
                  <button key={c.t} type="button" onClick={() => { setI(k); setHold(true); }} aria-label={c.t}
                    className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                    <span className={clsx("ai-counter grid size-12 place-items-center rounded-full border backdrop-blur transition-all duration-500",
                      on ? "scale-110 border-[#43B2E5] bg-[#43B2E5] text-navy-900 shadow-[0_0_30px_rgba(67,178,229,0.7)]" : "border-white/20 bg-[#0b1f3a]/80 text-[#7cc9ee] hover:border-white/50")}>
                      <Icon aria-hidden className="size-5" strokeWidth={1.7} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sample exchange */}
            <div className="absolute inset-x-[4%] bottom-[-4%] rounded-xl border border-white/12 bg-[#0b1f3a]/80 p-4 shadow-[0_30px_60px_rgba(0,0,0,0.35)] backdrop-blur-md md:inset-x-[10%]" aria-live="polite">
              <div key={i} className="scenario-msg flex flex-col gap-2.5">
                <p className="flex items-start gap-2 text-[14px] leading-6 text-white/85"><span className="mt-0.5 shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-white/70">{t.you}</span>{cap.q}</p>
                <p className="flex items-start gap-2 text-[14px] leading-6 text-white"><span className="mt-0.5 shrink-0 rounded bg-[#43B2E5]/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#7cc9ee]">{t.ai}</span><span>{answer}<span className="ms-0.5 inline-block h-3.5 w-px animate-pulse bg-white/70 align-middle" /></span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
