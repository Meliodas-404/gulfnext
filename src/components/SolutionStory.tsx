"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { CHEVRON_PATH } from "@/components/brand";

/**
 * Scroll story: solutions stack on one side; the framed photo on the other side follows the
 * one in the middle of the screen. Phones show each photo inline.
 */
export function SolutionStory({ items }: { items: { t: string; d: string; img: string }[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-40% 0px -40% 0px" });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, [items.length]);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <ol className="relative flex flex-col lg:pb-[18vh]">
        <span aria-hidden className="absolute start-[19px] top-2 bottom-2 hidden w-px bg-white/15 lg:block">
          <span className="block w-full bg-[#43B2E5] transition-[height] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ height: `${((active + 1) / items.length) * 100}%` }} />
        </span>
        {items.map((x, i) => {
          const on = i === active;
          return (
            <li key={x.t} ref={(el) => { refs.current[i] = el; }} data-i={i} className="relative flex gap-6 py-8 lg:min-h-[52vh] lg:items-center lg:py-0">
              <span className={clsx("relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-display text-[15px] font-semibold transition-all duration-500",
                on ? "border-[#43B2E5] bg-[#43B2E5] text-navy-900 shadow-[0_0_0_8px_rgba(67,178,229,0.15)]" : "border-white/25 bg-navy-900 text-white/60")}>{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-4">
                <h3 className={clsx("font-display text-[26px] leading-8 font-semibold transition-colors duration-500 md:text-[32px] md:leading-10", on ? "text-white" : "text-white/45")}>{x.t}</h3>
                <p className={clsx("max-w-[480px] text-[17px] leading-7 transition-colors duration-500", on ? "text-white/85" : "text-white/40")}>{x.d}</p>
                <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-sm lg:hidden">
                  <Image src={x.img} alt="" fill sizes="100vw" className="object-cover" />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[18vh]">
        <figure className="brand-frame">
          <span aria-hidden className="bf-corner bf-tl" /><span aria-hidden className="bf-corner bf-tr" />
          <span aria-hidden className="bf-corner bf-bl" /><span aria-hidden className="bf-corner bf-br" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-navy-900">
            {items.map((x, i) => (
              <Image key={x.img + i} src={x.img} alt={i === active ? x.t : ""} aria-hidden={i !== active} fill sizes="(min-width:1024px) 55vw, 100vw"
                className={clsx("object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)]", i === active ? "scale-100 opacity-100" : "scale-[1.08] opacity-0")} />
            ))}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,58,0.05)_40%,rgba(11,31,58,0.6)_100%)]" />
            <span aria-hidden className="bf-sheen" />
            <span aria-hidden className="bf-grid" />
          </div>
          <span className="bf-tab"><svg aria-hidden viewBox="0 0 95 134" className="h-[14px] w-[10px]"><path d={CHEVRON_PATH} fill="#43b2e5" /></svg><span>{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span></span>
          <figcaption key={active} className="bf-cap scenario-msg">{items[active].t}</figcaption>
        </figure>
        </div>
      </div>
    </div>
  );
}
