"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger);

type Pin = { name: string; x: number; y: number };
type T = { title: string; lead: string; cta: [string, string]; pins: Pin[]; rtl?: boolean };

/**
 * "Beyond the horizon": Earth from orbit over the Gulf. As you scroll the planet rises and
 * settles, the headline comes up from behind the horizon and the office pins light up.
 */
export function GulfHorizon({ t }: { t: T }) {
  const sec = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sec.current; if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "+=110%", pin: true, scrub: 0.8, anticipatePin: 1 } });
      tl.fromTo(".gh-earth", { scale: 1.45, yPercent: 22, rotate: -4 }, { scale: 1, yPercent: 0, rotate: 0, ease: "none" }, 0)
        .fromTo(".gh-title", { yPercent: 60, opacity: 0, filter: "blur(10px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", ease: "power2.out", duration: 0.5 }, 0.25)
        .fromTo(".gh-lead", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.55)
        .fromTo(".gh-pin", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.08, duration: 0.2 }, 0.7);
      return () => { tl.scrollTrigger?.kill(); tl.kill(); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sec} aria-labelledby="gh-title" className="relative isolate h-svh min-h-[620px] overflow-hidden bg-black text-white">
      <div className="gh-earth absolute inset-0 origin-[50%_80%] will-change-transform">
        <div className="absolute left-1/2 top-1/2 aspect-[3200/1460] w-[max(100vw,219svh)] -translate-x-[62%] -translate-y-[42%] md:-translate-x-1/2">
        <Image src="/img/gulf-horizon.webp" alt="" fill sizes="(min-width:1024px) 100vw, 219svh" className="object-cover" />
        {t.pins.map((p) => (
          <span key={p.name} className="gh-pin absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }} dir="ltr">
            <span className="relative flex items-center gap-2">
              <span className="relative grid size-3 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#43B2E5]/70" />
                <span className="size-2 rounded-full bg-[#43B2E5] shadow-[0_0_12px_#43B2E5]" />
              </span>
              <span className="rounded-sm bg-black/50 px-2 py-0.5 text-[12px] font-semibold tracking-[0.04em] backdrop-blur">{p.name}</span>
            </span>
          </span>
        ))}
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0.6)_50%,transparent_100%)]" />

      <div className="container-x relative flex h-full flex-col items-center pt-[14svh] text-center">
        <h2 id="gh-title" className="gh-title font-display text-[clamp(40px,7vw,112px)] leading-[0.98] font-semibold tracking-[-0.03em] text-white [text-shadow:0_10px_40px_rgba(0,0,0,0.6)]">{t.title}</h2>
        <div className="gh-lead mt-6 flex max-w-[560px] flex-col items-center gap-6">
          <p className="text-[17px] leading-7 text-white/75">{t.lead}</p>
          <Button href={t.cta[1]}>{t.cta[0]}</Button>
        </div>
      </div>
    </section>
  );
}
