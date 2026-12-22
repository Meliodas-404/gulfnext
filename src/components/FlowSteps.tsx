"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Step = { t: string; d: string; img?: string; alt?: string };

/**
 * A five step path told while scrolling. On desktop the screen holds: the steps advance one by one
 * down a progress rail, and the photo beside them wipes to the matching moment.
 * On phones each step is shown with its photo, one under the other.
 */
export function FlowSteps({ id, title, lead, steps }: { id: string; title: string; lead: string; steps: Step[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el, start: "top top", end: "bottom bottom",
        onUpdate: (s) => { setProg(s.progress); setI(Math.min(steps.length - 1, Math.floor(s.progress * steps.length * 0.999))); },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, [steps.length]);

  const jump = (k: number) => {
    const el = wrap.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + ((k + 0.5) / steps.length) * (el.offsetHeight - window.innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(top); else window.scrollTo({ top, behavior: "smooth" });
  };
  const n = (k: number) => String(k + 1).padStart(2, "0");
  const rail = Math.min(100, prog * 100);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 bg-surface-2" data-no-fx>
      {/* Desktop: pinned story */}
      <div ref={wrap} className="relative hidden lg:block" style={{ height: `${steps.length * 65 + 60}vh` }}>
        <div className="sticky top-0 flex h-svh min-h-[660px] items-center overflow-hidden">
          <div className="container-x grid w-full grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h2 id={`${id}-title`} className="h2 text-fg">{title}</h2>
                <p className="max-w-[520px] text-[17px] leading-7 text-muted">{lead}</p>
              </div>
              <ol className="relative flex flex-col gap-1">
                <span aria-hidden className="absolute start-5 top-5 bottom-5 w-0.5 bg-line">
                  <span className="absolute inset-x-0 top-0 bg-primary" style={{ height: `${rail}%` }} />
                </span>
                {steps.map((s, k) => (
                  <li key={s.t}>
                    <button type="button" onClick={() => jump(k)} aria-current={k === i ? "step" : undefined} className="relative flex w-full items-start gap-5 py-3 text-start">
                      <span className={clsx("relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 font-display text-[15px] font-semibold transition-all duration-500",
                        k <= i ? "border-primary bg-primary text-on-primary" : "border-line bg-bg text-muted", k === i && "scale-110 shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_18%,transparent)]")}>{n(k)}</span>
                      <span className="flex flex-col pt-1.5">
                        <span className={clsx("font-display text-[20px] font-semibold transition-colors duration-300", k === i ? "text-fg" : "text-fg/45")}>{s.t}</span>
                        <span className={clsx("grid transition-[grid-template-rows,opacity] duration-500", k === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <span className="overflow-hidden"><span className="block pt-1 text-[15px] leading-6 text-muted">{s.d}</span></span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[18px] bg-navy-900 shadow-[0_40px_100px_rgba(11,31,58,0.25)]">
              {steps.map((s, k) => s.img && (
                <div key={s.img} className={clsx("absolute inset-0 transition-[clip-path] duration-[1s] ease-[cubic-bezier(.76,0,.24,1)]",
                  k <= i ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]")} style={{ zIndex: k }}>
                  <Image src={s.img} alt={s.alt ?? ""} fill sizes="(min-width:1024px) 55vw, 100vw"
                    className={clsx("object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)]", k === i ? "scale-100" : "scale-110")} />
                </div>
              ))}
              <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-1/3 bg-[linear-gradient(0deg,rgba(7,14,26,0.8),transparent)]" />
              <div className="absolute inset-x-6 bottom-6 z-30 flex items-end justify-between gap-4">
                <span key={i} className="animate-[why-row_.6s_cubic-bezier(.16,1,.3,1)_both] font-display text-[22px] font-semibold text-white">{steps[i].t}</span>
                <span className="font-mono text-sm text-white/70 tabular-nums">{n(i)} / {n(steps.length - 1)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets */}
      <div className="container-x section-y flex flex-col gap-10 lg:hidden">
        <div className="flex flex-col gap-4">
          <h2 className="h2 text-fg" aria-hidden>{title}</h2>
          <p className="text-[17px] leading-7 text-muted">{lead}</p>
        </div>
        <ol className="flex flex-col gap-8">
          {steps.map((s, k) => (
            <li key={s.t} className="flex flex-col gap-4">
              {s.img && <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]"><Image src={s.img} alt={s.alt ?? ""} fill sizes="100vw" className="object-cover" /></div>}
              <div className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-[15px] font-semibold text-on-primary">{n(k)}</span>
                <span className="flex flex-col gap-1"><span className="font-display text-[18px] font-semibold text-fg">{s.t}</span><span className="text-[15px] leading-6 text-muted">{s.d}</span></span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
