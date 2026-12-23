"use client";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { OrbitScene, type OrbitItem } from "@/components/OrbitScene";

/**
 * Service detail pages: the technologies circle the service across the whole screen. The wheel moves on by itself;
 * drag it to spin, or pick one to bring it to the front. After that it stays where the visitor left it.
 */
export function TechOrbit({ title, items, hub, img }: { title: string; items: OrbitItem[]; hub: ReactNode; img: string }) {
  const box = useRef<HTMLElement>(null);
  const goal = useRef(0);
  const mine = useRef(false); // the visitor has taken over
  const dragged = useRef(false);
  const [on, setOn] = useState(0);
  const n = items.length;

  useEffect(() => {
    const el = box.current; if (!el) return;
    let seen = false, hover = false, down = false, x0 = 0, g0 = 0;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.3 }); io.observe(el);
    const auto = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => { if (auto && seen && !hover && !down && !mine.current && !document.hidden) goal.current += 1; }, 2400);
    const start = (e: PointerEvent) => { if (e.button) return; down = true; dragged.current = false; x0 = e.clientX; g0 = goal.current; };
    const move = (e: PointerEvent) => {
      hover = e.pointerType === "mouse" && !!(e.target as Element).closest("button");
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 6) { dragged.current = true; mine.current = true; }
      if (dragged.current) goal.current = g0 - (dx / el.clientWidth) * n * 0.8;
    };
    const end = () => { if (!down) return; down = false; if (dragged.current) goal.current = Math.round(goal.current); };
    const focus = (e: Event) => { if ((e.target as Element).matches(":focus-visible")) mine.current = true; };
    el.addEventListener("pointerdown", start); el.addEventListener("focusin", focus);
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
    return () => {
      clearInterval(id); io.disconnect(); el.removeEventListener("pointerdown", start); el.removeEventListener("focusin", focus);
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", end); window.removeEventListener("pointercancel", end);
    };
  }, [n]);

  const pick = (i: number) => {
    if (dragged.current) return; // the end of a drag, not a tap
    mine.current = true;
    const from = Math.round(goal.current); let d = (((i - from) % n) + n) % n;
    if (d > n / 2) d -= n; // the short way round
    goal.current = from + d;
  };

  return (
    <section ref={box} data-no-fx aria-labelledby="svc-tech" className="relative h-svh max-h-[940px] min-h-[620px] cursor-grab touch-pan-y overflow-hidden bg-[#08131D] text-white select-none active:cursor-grabbing">
      <Image src={img} alt="" fill sizes="100vw" draggable={false} className="scale-105 object-cover opacity-25 blur-[3px]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,29,0.95),rgba(8,19,29,0.55)_45%,rgba(8,19,29,0.97))]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_48%,rgba(11,181,140,0.24),transparent_70%)]" />
      <OrbitScene items={items} hub={hub} goal={goal} onFront={setOn} onPick={pick} tone="light" labels="wide"
        anchorClass="inset-x-[13%] top-[26%] h-[40%] lg:inset-x-[max(14%,calc(50%-560px))] lg:top-[31%] lg:h-[38%]" />
      <div className="container-x pointer-events-none relative z-40 flex h-full flex-col items-center justify-between pt-20 pb-14 text-center lg:pt-20 lg:pb-12">
        <h2 id="svc-tech" className="h2 text-white">{title}</h2>
        <div aria-hidden className="grid">
          {items.map((x, i) => (
            <span key={x.id} className={clsx("col-start-1 row-start-1 font-display text-[clamp(26px,3.6vw,54px)] leading-[1.15] font-semibold tracking-tight transition-[opacity,translate,filter] duration-500 ease-[cubic-bezier(.16,1,.3,1)] rtl:tracking-normal", i === on ? "opacity-100" : "translate-y-6 opacity-0 blur-sm")}>{x.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
