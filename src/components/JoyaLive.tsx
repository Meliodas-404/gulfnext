"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui";

/** A portrait clip of Joya talking, playing only while on screen, with a bilingual caption. */
export function JoyaLive({ c }: { c: { pill: string; title: string; lead: string; steps: [string, string][]; cta: string; href: string; capAr: string; capEn: string; label: string } }) {
  const v = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = v.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!el.src) el.src = "/video/joya-talk-916.mp4"; el.play().catch(() => {}); } else el.pause();
    }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <section aria-labelledby="joya-live" className="bg-[#0e0d10] text-white">
      <div className="container-x section-y grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20">
        <div className="flex flex-col gap-6">
          <h2 id="joya-live" className="h2 text-white">{c.title}</h2>
          <p className="max-w-[560px] text-[17px] leading-7 text-white/75">{c.lead}</p>
          <ol className="flex flex-col gap-4 border-t border-white/12 pt-6">
            {c.steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#F19A4A]/60 font-display text-[15px] font-semibold text-[#F19A4A]">{i + 1}</span>
                <span className="flex flex-col gap-0.5"><span className="font-display text-[18px] font-semibold">{t}</span><span className="text-[15px] leading-6 text-white/65">{d}</span></span>
              </li>
            ))}
          </ol>
          <div><Button href={c.href}>{c.cta}</Button></div>
        </div>
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[420px] overflow-hidden rounded-[22px] border border-white/12 bg-[#18171c] shadow-[0_40px_100px_rgba(241,154,74,0.18)]">
          <video ref={v} muted loop playsInline poster="/img/joya-portrait-bd.webp" aria-label={c.label} onPlaying={() => setOn(true)}
            className="absolute inset-0 size-full object-cover" />
          <span className="absolute start-4 top-4 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[12px] backdrop-blur">
            <span className={clsx("size-2 rounded-full", on ? "animate-pulse bg-red-500" : "bg-white/50")} />{c.pill}
          </span>
          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1 rounded-2xl bg-black/60 p-4 backdrop-blur">
            <p lang="ar" dir="rtl" className="font-arabic text-[15px] leading-6">{c.capAr}</p>
            <p className="text-[13px] leading-5 text-white/75">{c.capEn}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
