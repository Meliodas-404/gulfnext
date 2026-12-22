"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger);

type Cap = { t: string; d: string; img: string };
type T = { title: string; lead: string; caps: Cap[]; a: [string, string]; b: [string, string]; rtl?: boolean };

/**
 * GulfNext AI: a row of tall glass cards, each with a short statement on top and a glossy
 * 3D object below. On desktop the row is pinned and scrolls sideways with the page.
 */
export function AISection({ t }: { t: T }) {
  const sec = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = sec.current, track = row.current; if (!el || !track) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth ?? track.clientWidth));
      if (dist() < 40) return;
      setPinned(true);
      const tw = gsap.to(track, {
        x: () => (t.rtl ? 1 : -1) * dist(), ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist() + 200}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      return () => { tw.scrollTrigger?.kill(); tw.kill(); gsap.set(track, { x: 0 }); setPinned(false); };
    });
    return () => mm.revert();
  }, [t.rtl]);

  return (
    <section ref={sec} aria-labelledby="ai-title" className="relative isolate overflow-hidden bg-[#050b16] text-white lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(15,111,166,0.22)_0%,transparent_70%)]" />
      <div className="container-x flex flex-col gap-12 py-24 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="ai-title" className="h2 max-w-[640px] text-white">{t.title}</h2>
          <div className="flex flex-col gap-6">
            <p className="text-[17px] leading-7 text-white/70">{t.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={t.a[1]}>{t.a[0]}</Button>
              <Button href={t.b[1]} variant="ghost" icon="none">{t.b[0]}</Button>
            </div>
          </div>
        </div>

        <div className={clsx("-mx-5 md:-mx-10", !pinned && "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden")}>
          <div ref={row} className={clsx("flex w-max gap-4 px-5 md:px-10", !pinned && "snap-x snap-mandatory")}>
            {t.caps.map((c, i) => (
              <article key={c.t} className="ai-card group relative flex h-[440px] w-[78vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[#070e1a] transition-[border-color,box-shadow] duration-500 hover:border-[#43B2E5]/45 hover:shadow-[0_30px_80px_rgba(15,111,166,0.25)] sm:w-[300px] lg:h-[min(520px,60svh)] lg:w-[340px]">
                <Image src={c.img} alt="" fill sizes="340px" className="ai-obj object-cover object-bottom" style={{ animationDelay: `${i * -1.3}s` }} />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#070e1a_0%,rgba(7,14,26,0.85)_28%,transparent_55%)]" />
                <div aria-hidden className="absolute inset-0 rounded-[14px] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_40%)]" />
                <div className="relative flex flex-col gap-2.5 p-6">
                  <h3 className="font-display text-[22px] leading-7 font-semibold text-white">{c.t}</h3>
                  <p className="text-[14px] leading-[22px] text-white/62">{c.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
