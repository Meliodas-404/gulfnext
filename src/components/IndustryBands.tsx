"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Item = { id: string; name: string; desc: string; href: string; img: string };

/**
 * Full bleed industry band: the active sector's photo fills the section, sectors sit in
 * columns split by thin lines, and the active column opens to show its line and link.
 */
export function IndustryBands({ id = "ind-title", title, items, more, all, allHref, rtl = false }: { id?: string; title: string; items: Item[]; more: string; all?: string; allHref?: string; rtl?: boolean }) {
  const [active, setActive] = useState(0);
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current; if (!el) return;
    const update = () => {
      const x = Math.abs(el.scrollLeft);
      setEdge({ start: x < 4, end: x + el.clientWidth >= el.scrollWidth - 4 });
    };
    update(); el.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  // Desktop: pin the band and let vertical scroll walk the columns sideways; the active
  // column and background follow. Phones keep the swipeable row; reduce motion keeps the arrows.
  const sec = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const el = sec.current, ul = row.current; if (!el || !ul) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const n = items.length;
      const max = () => ul.scrollWidth - ul.clientWidth;
      if (max() < 8) return;
      setPinned(true);
      const st = ScrollTrigger.create({
        trigger: el, start: "top top", end: () => `+=${Math.max(max(), n * 260)}`, pin: true, pinSpacing: true, scrub: true, anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          ul.scrollLeft = (rtl ? -1 : 1) * p * max();
          setActive(Math.min(n - 1, Math.round(p * (n - 1))));
        },
      });
      return () => { st.kill(); setPinned(false); };
    });
    return () => mm.revert();
  }, [items.length, rtl]);

  const step = (dir: 1 | -1) => {
    const el = row.current; if (!el) return;
    const w = (el.querySelector("li") as HTMLElement | null)?.offsetWidth ?? 300;
    el.scrollBy({ left: dir * w * (rtl ? -1 : 1), behavior: "smooth" });
  };
  const Prev = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  return (
    <section ref={sec} aria-labelledby={id} className="relative isolate flex flex-col overflow-hidden bg-navy-900 text-white lg:h-svh lg:min-h-[640px]">
      {items.map((it, i) => (
        <Image key={it.id} src={it.img} alt="" aria-hidden fill sizes="100vw"
          className={clsx("-z-10 object-cover object-[50%_35%] transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)]", i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0")} />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,31,58,0.55)_0%,rgba(11,31,58,0.25)_40%,rgba(11,31,58,0.85)_100%)]" />

      <div className="container-x flex shrink-0 items-start justify-between gap-6 pt-16 lg:pt-14">
        <h2 id={id} className="font-display text-[clamp(44px,6.4vw,104px)] leading-[0.95] font-semibold tracking-[-0.03em] text-white/90">{title}</h2>
        <div className={clsx("hidden items-center gap-2 pt-4 md:flex", pinned && "lg:hidden")}>
          {all && allHref && <Link href={allHref} className="me-3 text-sm font-medium text-white/85 underline-offset-4 hover:underline">{all}</Link>}
          <button type="button" aria-label="Previous" onClick={() => step(-1)} disabled={edge.start}
            className="grid size-11 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-navy-900 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"><Prev className="size-5" /></button>
          <button type="button" aria-label="Next" onClick={() => step(1)} disabled={edge.end}
            className="grid size-11 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-navy-900 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"><Next className="size-5" /></button>
        </div>
      </div>

      <ul ref={row} className={clsx("mt-8 flex h-[440px] overflow-x-auto", pinned ? "snap-none" : "snap-x snap-mandatory", " [scrollbar-width:none] lg:h-auto lg:min-h-0 lg:flex-1 [&::-webkit-scrollbar]:hidden")}>
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.id} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="relative flex w-[82%] shrink-0 snap-start border-s border-white/25 first:border-s-0 sm:w-1/2 lg:w-1/3">
              <div className="flex h-full w-full flex-col justify-end gap-4 px-6 pb-10 lg:px-8 lg:pb-12">
                <h3>
                  <button type="button" onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-expanded={on}
                    className={clsx("text-start font-display font-semibold transition-[font-size] duration-500", on ? "text-[32px] leading-10 lg:text-[40px] lg:leading-[48px]" : "text-[26px] leading-8 lg:text-[30px]")}>
                    {it.name}
                  </button>
                </h3>
                <div inert={!on} className={clsx("grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="flex flex-col gap-5 overflow-hidden">
                    <p className="max-w-[360px] text-[16px] leading-7 text-white/90">{it.desc}</p>
                    <Link href={it.href} scroll={!it.href.startsWith("#")} onClick={() => { if (it.href.startsWith("#")) window.dispatchEvent(new CustomEvent("industry-pick", { detail: it.href.slice(1) })); }} className="group flex w-fit items-center gap-2 text-[18px] font-semibold text-[#43B2E5]">
                      {more}<ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
