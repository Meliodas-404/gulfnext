"use client";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui";
import map from "@/content/gccMap.json";

gsap.registerPlugin(ScrollTrigger);

type Code = keyof typeof map.desktop.paths;
type T = { title: string; lead: string; cta: [string, string]; names: Record<Code, string>; cities: { riyadh: string; dubai: string } };

/**
 * Positions in percent of the picture. Large countries carry their name inside; small ones have it above,
 * joined by a line (`from` is a point in the country, `at` is the name).
 */
const LAYOUT = {
  desktop: {
    inside: { SAU: [41, 77], OMN: [73.4, 80] },
    out: { KWT: { from: [48.5, 59], at: [48.5, 52.2] }, BHR: { from: [55.6, 66], at: [56, 55.2] }, QAT: { from: [57.5, 67.4], at: [62.8, 58] }, ARE: { from: [68.4, 69], at: [71.2, 61.2] } },
    riyadh: [46.36, 69.02], dubai: [67.09, 69.16],
  },
  mobile: {
    inside: { SAU: [39, 76], OMN: [85.4, 77.4] },
    out: { KWT: { from: [48.5, 66.1], at: [44, 62.4] }, BHR: { from: [59.1, 70], at: [60, 63.8] }, QAT: { from: [61.9, 70.7], at: [74, 65.6] }, ARE: { from: [78.5, 70.8], at: [86, 67.6] } },
    riyadh: [45.23, 71.73], dubai: [76.39, 71.41],
  },
};
const pos = ([x, y]: number[]) => ({ left: `${x}%`, top: `${y}%` });
const shadow = "[text-shadow:0_0_14px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.9)]";

/** Earth at night with the six GCC countries lit up. The picture, the glow and the borders share one projection, so they line up exactly. */
function Scene({ kind, t }: { kind: "desktop" | "mobile"; t: T }) {
  const m = map[kind], l = LAYOUT[kind], wide = kind === "desktop";
  return (
    <div style={{ aspectRatio: `${m.w}/${m.h}` }}
      className={clsx("absolute bottom-0 left-1/2 -translate-x-1/2", wide ? "w-[max(100vw,177.8svh)] max-w-none [@media(max-aspect-ratio:1/1)]:hidden" : "hidden w-[max(100vw,46.3svh)] max-w-none [@media(max-aspect-ratio:1/1)]:block")}>
      <Image src={`/img/gcc-earth-${kind}.webp`} alt="" fill sizes={wide ? "max(100vw, 178vh)" : "100vw"} />
      <div className="gh-glow absolute inset-0"><Image src={`/img/gcc-glow-${kind}.webp`} alt="" fill sizes={wide ? "max(100vw, 178vh)" : "100vw"} className="gcc-pulse" /></div>
      <svg aria-hidden viewBox={`0 0 ${m.w} ${m.h}`} className="absolute inset-0 size-full" fill="none" strokeLinejoin="round">
        {(Object.keys(m.paths) as Code[]).map((c) => (
          <path key={c} d={m.paths[c]} pathLength={1} className="gh-line" stroke="#B4FFE8" strokeWidth={wide ? 4 : 3.6} strokeDasharray="1" />
        ))}
        {Object.entries(l.out).map(([c, { from, at }]) => (
          <line key={c} className="gh-name" x1={(from[0] / 100) * m.w} y1={(from[1] / 100) * m.h} x2={(at[0] / 100) * m.w} y2={(at[1] / 100) * m.h} stroke="#fff" strokeOpacity="0.75" strokeWidth={wide ? 2.4 : 2.6} />
        ))}
      </svg>
      {Object.entries(l.inside).map(([c, p]) => (
        <span key={c} style={pos(p)} className={clsx("gh-name absolute -translate-x-1/2 -translate-y-1/2 text-center font-display leading-tight font-semibold text-white", shadow, wide ? "text-[clamp(18px,2vw,34px)]" : c === "OMN" ? "text-[clamp(13px,3.4vw,26px)]" : "text-[clamp(14px,4.4vw,28px)]")}>{t.names[c as Code]}</span>
      ))}
      {Object.entries(l.out).map(([c, { at }]) => (
        <span key={c} style={pos(at)} className={clsx("gh-name absolute -translate-x-1/2 -translate-y-full pb-1 font-display leading-tight font-semibold whitespace-nowrap text-white", shadow, wide ? "text-[clamp(14px,1.25vw,21px)]" : "text-[clamp(13px,3.6vw,24px)]")}>{t.names[c as Code]}</span>
      ))}
      {(["riyadh", "dubai"] as const).map((c) => (
        <span key={c} style={pos(l[c])} className="gh-name absolute" dir="ltr">
          <span className="absolute grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="absolute inset-0 rounded-full bg-white/60 motion-safe:animate-ping" />
            <span className="size-2.5 rounded-full border-2 border-[#087A5F] bg-white" />
          </span>
          {wide && <span className={clsx("absolute -translate-y-1/2 text-[clamp(14px,1.05vw,18px)] font-semibold whitespace-nowrap text-white", c === "dubai" ? "right-3.5" : "left-3.5", shadow)}>{t.cities[c]}</span>}
        </span>
      ))}
    </div>
  );
}

/**
 * "Beyond the horizon": Earth from orbit over the Gulf. As you scroll the planet settles, the GCC lights up,
 * its borders are drawn and each country is named.
 */
export function GulfHorizon({ t }: { t: T }) {
  const sec = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sec.current; if (!el) return;
    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "+=130%", pin: true, scrub: 0.8, anticipatePin: 1 } });
      tl.fromTo(".gh-earth", { scale: 1.3, yPercent: 12 }, { scale: 1, yPercent: 0, ease: "none", duration: 0.6 }, 0)
        .fromTo(".gh-title", { yPercent: 60, opacity: 0, filter: "blur(10px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", ease: "power2.out", duration: 0.35 }, 0.05)
        .fromTo(".gh-lead", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25 }, 0.25)
        .fromTo(".gh-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "power1.inOut", duration: 0.45 }, 0.15)
        .fromTo(".gh-glow", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.35)
        .fromTo(".gh-name", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.6)
        .to({}, { duration: 0.25 }); // hold the finished map
      return () => { tl.scrollTrigger?.kill(); tl.kill(); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} aria-labelledby="gh-title" className="relative isolate h-svh min-h-[640px] overflow-hidden bg-black text-white">
      <div className="gh-earth absolute inset-0 origin-[50%_75%] will-change-transform">
        <Scene kind="desktop" t={t} />
        <Scene kind="mobile" t={t} />
      </div>
      <div className="container-x pointer-events-none relative flex h-full flex-col items-center pt-[max(88px,10svh)] text-center">
        <h2 id="gh-title" className="gh-title font-display text-[clamp(38px,min(6.4vw,11svh),100px)] leading-[1.02] font-semibold tracking-[-0.03em] text-white [text-shadow:0_10px_40px_rgba(0,0,0,0.6)] rtl:leading-[1.25] rtl:tracking-normal">{t.title}</h2>
        <div className="gh-lead mt-4 flex max-w-[560px] flex-col items-center gap-5">
          <p className="text-[17px] leading-7 text-white/80">{t.lead}</p>
          <span className="pointer-events-auto"><Button href={t.cta[1]}>{t.cta[0]}</Button></span>
        </div>
      </div>
    </section>
  );
}
