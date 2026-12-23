"use client";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand";
import { Button } from "@/components/ui";
import { OrbitScene, type OrbitItem } from "@/components/OrbitScene";

export type ServiceOrbitItem = OrbitItem & { name: string; body: string; href: string; cta: string; img: string };

/**
 * Services page: the screen holds while scrolling brings the five practices round the GulfNext mark, one by one.
 * The practice at the front is named in large type and its photo fills the room behind.
 */
export function ServiceOrbit({ title, items }: { title: string; items: ServiceOrbitItem[] }) {
  const track = useRef<HTMLElement>(null);
  const goal = useRef(0);
  const [on, setOn] = useState(0);
  const last = items.length - 1;

  useEffect(() => {
    const el = track.current; if (!el) return;
    const read = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))) * last;
      const i = Math.floor(p), f = p - i;
      // rest on each practice, then swing to the next
      const s = Math.min(1, Math.max(0, (f - 0.25) / 0.5));
      goal.current = i + s * s * (3 - 2 * s);
    };
    read();
    window.addEventListener("scroll", read, { passive: true }); window.addEventListener("resize", read);
    return () => { window.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, [last]);

  const goTo = (i: number) => {
    const el = track.current; if (!el) return;
    const r = el.getBoundingClientRect(), y = window.scrollY + r.top + (i / last) * (r.height - window.innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y });
  };

  return (
    <section ref={track} data-no-fx aria-labelledby="orbit-title" style={{ height: `${items.length * 75 + 60}svh` }} className="relative bg-[#08131D] text-white">
      <div className="sticky top-0 h-svh min-h-[620px] overflow-hidden">
        {items.map((x, i) => (
          <div key={x.id} aria-hidden className={clsx("absolute inset-0 transition-[opacity,scale] duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)]", i === on ? "scale-100 opacity-75" : "scale-115 opacity-0")}>
            <Image src={x.img} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        ))}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,19,29,0.95)_0%,rgba(8,19,29,0.72)_45%,rgba(8,19,29,0.45)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(8,19,29,0.6),rgba(8,19,29,0.94)_62%)] lg:rtl:bg-[linear-gradient(270deg,rgba(8,19,29,0.95)_0%,rgba(8,19,29,0.72)_45%,rgba(8,19,29,0.45)_100%)]" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_50%,rgba(11,181,140,0.22),transparent_70%)] max-lg:bg-[radial-gradient(90%_45%_at_50%_36%,rgba(11,181,140,0.24),transparent_70%)] lg:rtl:bg-[radial-gradient(60%_60%_at_30%_50%,rgba(11,181,140,0.22),transparent_70%)]" />

        <OrbitScene items={items} hub={<Mark className="size-[46%] text-white" />} goal={goal} onFront={setOn} onPick={goTo}
          anchorClass="top-[22%] h-[26%] inset-x-[17%] lg:top-[24%] lg:h-[44%] lg:start-[45%] lg:end-[7%]" />

        <div className="container-x pointer-events-none relative z-40 flex h-full flex-col justify-between pt-24 pb-10 lg:py-28">
          <h2 id="orbit-title" className="max-w-[420px] font-display text-[22px] leading-8 font-medium text-white/80 lg:text-[26px]">{title}</h2>
          <div className="flex flex-col gap-8 lg:gap-12">
            {/* All panels share one grid cell, so the height never jumps. */}
            <div className="grid items-end">
              {items.map((x, i) => (
                <div key={x.id} inert={i !== on}
                  className={clsx("col-start-1 row-start-1 flex flex-col items-start gap-5 transition-[opacity,translate,filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)]", i === on ? "pointer-events-auto opacity-100" : i < on ? "-translate-y-14 opacity-0 blur-sm" : "translate-y-14 opacity-0 blur-sm")}>
                  <h3 className="max-w-[640px] font-display text-[clamp(36px,5vw,80px)] leading-[1] font-semibold tracking-tight text-white rtl:leading-[1.25] rtl:tracking-normal">{x.name}</h3>
                  <p className="max-w-[460px] text-[16px] leading-7 text-white/80 md:text-[18px]">{x.body}</p>
                  <Button href={x.href} icon="right">{x.cta}</Button>
                </div>
              ))}
            </div>
            <div aria-hidden className="flex gap-2">
              {items.map((x, i) => <span key={x.id} className={clsx("h-[3px] rounded-full transition-[width,background-color] duration-700", i === on ? "w-14 bg-[#0BB58C]" : "w-6 bg-white/25")} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
