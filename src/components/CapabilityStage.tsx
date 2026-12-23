"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Cap = { t: string; d: string; img: string };

/**
 * Service capabilities as a stage. On desktop the screen holds while you scroll through the list;
 * the active capability's 3D object floats on the stage and leans toward the pointer.
 * On phones each capability is a card with its own object, in a swipeable row.
 */
export function CapabilityStage({ title, caps }: { title: string; caps: Cap[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el, start: "top top", end: "bottom bottom",
        onUpdate: (s) => { setProg(s.progress); setOn(Math.min(caps.length - 1, Math.floor(s.progress * caps.length * 0.999))); },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, [caps.length]);

  const tilt = (e: React.PointerEvent) => {
    const s = stage.current; if (!s || e.pointerType !== "mouse") return;
    const r = s.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    s.style.setProperty("--rx", `${y * -16}deg`); s.style.setProperty("--ry", `${x * 18}deg`);
    s.style.setProperty("--gx", `${(x + 0.5) * 100}%`); s.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const reset = () => { const s = stage.current; if (!s) return; s.style.setProperty("--rx", "0deg"); s.style.setProperty("--ry", "0deg"); };
  const jump = (i: number) => {
    const el = wrap.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / caps.length) * (el.offsetHeight - window.innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(top); else window.scrollTo({ top, behavior: "smooth" });
  };
  const n = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section aria-labelledby="svc-cap" className="relative bg-[#0c0d10] text-white" data-no-fx>
      {/* Desktop: pinned stage */}
      <div ref={wrap} className="relative hidden lg:block" style={{ height: `${caps.length * 70 + 60}vh` }}>
        <div className="sticky top-0 flex h-svh min-h-[640px] items-center overflow-hidden">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_60%_at_30%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
          <div className="container-x relative grid w-full grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-16">
            <div ref={stage} onPointerMove={tilt} onPointerLeave={reset} className="relative aspect-square w-full max-w-[600px]" style={{ perspective: "1200px" }}>
              <div className="cap-stage absolute inset-0 rounded-[28px] border border-white/[0.08] bg-[linear-gradient(160deg,#1a1c21_0%,#111216_55%,#0c0d10_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                {caps.map((c, i) => (
                  <div key={c.img} className={`absolute inset-[20%] transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] ${i === on ? "scale-100 opacity-100 blur-0" : i < on ? "-translate-y-10 scale-90 opacity-0 blur-md" : "translate-y-10 scale-90 opacity-0 blur-md"}`}>
                    <Image src={c.img} alt="" fill sizes="360px" className="ai-obj object-contain" />
                  </div>
                ))}
                <span className="absolute start-7 top-6 font-mono text-sm text-white/50 tabular-nums">{n(on)} / {n(caps.length - 1)}</span>
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <h2 id="svc-cap" className="h2 text-white">{title}</h2>
              <ol className="flex flex-col">
                {caps.map((c, i) => {
                  const fill = Math.max(0, Math.min(1, prog * caps.length - i));
                  return (
                    <li key={c.t} className="relative border-b border-white/10">
                      <button type="button" onClick={() => jump(i)} className="flex w-full items-baseline gap-6 py-4 text-start">
                        <span className={`font-mono text-sm tabular-nums transition-colors ${i === on ? "text-[#0BB58C]" : "text-white/30"}`}>{n(i)}</span>
                        <span className="flex flex-1 flex-col">
                          <span className={`font-display text-[clamp(20px,1.7vw,26px)] font-semibold transition-colors duration-300 ${i === on ? "text-white" : "text-white/40"}`}>{c.t}</span>
                          <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${i === on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                            <span className="overflow-hidden"><span className="block pt-1.5 text-[15px] leading-6 text-white/70">{c.d}</span></span>
                          </span>
                        </span>
                      </button>
                      <span aria-hidden className="absolute start-0 -bottom-px h-px bg-[#0BB58C]" style={{ width: `${fill * 100}%` }} />
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets: swipeable cards */}
      <div className="container-x section-y flex flex-col gap-8 lg:hidden">
        <h2 className="h2 text-white" aria-hidden>{title}</h2>
        <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {caps.map((c, i) => (
            <li key={c.t} className="relative flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[linear-gradient(160deg,#1a1c21,#0e0f12)] sm:w-[46%]">
              <div className="relative aspect-square"><Image src={c.img} alt="" fill sizes="80vw" className="ai-obj object-contain p-12" /></div>
              <div className="flex flex-col gap-1.5 p-5 pt-0">
                <span className="font-mono text-xs text-[#0BB58C]">{n(i)}</span>
                <h3 className="font-display text-lg font-semibold">{c.t}</h3>
                <p className="text-[14px] leading-6 text-white/70">{c.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
