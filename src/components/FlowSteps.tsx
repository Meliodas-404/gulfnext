"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

/** A five step path with a progress line that walks through the steps while on screen. */
export function FlowSteps({ id, title, lead, steps }: { id: string; title: string; lead: string; steps: { t: string; d: string }[] }) {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { if (!seen) return; setI(steps.length - 1); return; }
    const t = window.setTimeout(() => setI((x) => (x + 1) % steps.length), i === steps.length - 1 ? 3200 : 1800);
    return () => window.clearTimeout(t);
  }, [i, seen, steps.length]);
  const pct = (i / (steps.length - 1)) * 100;
  return (
    <section ref={box} id={id} aria-labelledby={`${id}-title`} className="section-y scroll-mt-20 bg-surface-2">
      <div className="container-x flex flex-col gap-14">
        <div data-reveal className="flex max-w-[720px] flex-col gap-4">
          <h2 id={`${id}-title`} className="h2 text-fg">{title}</h2>
          <p className="text-[17px] leading-7 text-muted">{lead}</p>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute start-5 end-5 top-5 hidden h-0.5 bg-line md:block">
            <div className="h-full bg-primary transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ width: `${pct}%` }} />
          </div>
          <ol className="grid gap-8 md:grid-cols-5 md:gap-6">
            {steps.map((s, k) => (
              <li key={s.t} className="relative flex gap-4 md:flex-col">
                <button type="button" onClick={() => setI(k)} aria-current={k === i ? "step" : undefined}
                  className={clsx("relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 font-display text-[15px] font-semibold transition-all duration-500",
                    k <= i ? "border-primary bg-primary text-on-primary" : "border-line bg-bg text-muted", k === i && "scale-110 shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_18%,transparent)]")}>
                  {String(k + 1).padStart(2, "0")}
                </button>
                <span className="flex flex-col gap-1.5">
                  <span className={clsx("font-display text-[18px] font-semibold transition-colors", k <= i ? "text-fg" : "text-fg/60")}>{s.t}</span>
                  <span className="text-[15px] leading-6 text-muted">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
