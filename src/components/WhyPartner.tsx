"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Pillar = { title: string; desc: string; img: string };
type Row = { title: string; body: string; img: string };
type Ledger = { title: string; href: string; more: string; items: Row[] };

/**
 * Why GulfNext, told as two immersive scenes.
 * 1. A full screen scroll story: the screen holds while the three promises pass one by one,
 *    each with its own full bleed photo.
 * 2. A ledger room: pick engagement or security, and the room behind the list changes to the row you point at.
 */
export function WhyPartner({ title, pillars, ledgers, rtl = false }: { title: string; pillars: Pillar[]; ledgers: Ledger[]; rtl?: boolean }) {
  const story = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [prog, setProg] = useState(0);
  const [tab, setTab] = useState(0);
  const [row, setRow] = useState(0);

  useEffect(() => {
    const el = story.current; if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom bottom",
      onUpdate: (s) => { setProg(s.progress); setOn(Math.min(pillars.length - 1, Math.floor(s.progress * pillars.length * 0.999))); },
    });
    return () => st.kill();
  }, [pillars.length]);

  const n = (i: number) => String(i + 1).padStart(2, "0");
  const l = ledgers[tab];
  const items = l.items;

  return (
    <section id="why-gulfnext" aria-labelledby="why-title" className="relative scroll-mt-28 bg-[#070e1a] text-white">
      {/* Scene 1: scroll story */}
      <div ref={story} style={{ height: `${pillars.length * 100 + 40}svh` }} className="relative">
        <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
          {pillars.map((p, i) => (
            <div key={p.img} aria-hidden className={`absolute inset-0 transition-[opacity,clip-path] duration-[1.1s] ease-[cubic-bezier(.16,1,.3,1)] ${i === on ? "opacity-100 [clip-path:inset(0_0_0_0)]" : i < on ? "opacity-0 [clip-path:inset(0_0_100%_0)]" : "opacity-0 [clip-path:inset(100%_0_0_0)]"}`}>
              <Image src={p.img} alt="" fill sizes="100vw" className="object-cover" style={{ transform: `scale(${1.18 - (i === on ? (prog * pillars.length - i) * 0.12 : 0)})` }} />
            </div>
          ))}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,14,26,0.92)_0%,rgba(7,14,26,0.55)_55%,rgba(7,14,26,0.2)_100%)] rtl:bg-[linear-gradient(270deg,rgba(7,14,26,0.92)_0%,rgba(7,14,26,0.55)_55%,rgba(7,14,26,0.2)_100%)]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,#070e1a,transparent)]" />

          <div className="container-x relative flex h-full flex-col justify-between py-24 lg:py-28">
            <h2 id="why-title" className="h2 max-w-[640px] text-white">{title}</h2>

            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="relative min-h-[300px] md:min-h-[360px]">
                {pillars.map((p, i) => (
                  <div key={p.title} aria-hidden={i !== on} className={`absolute inset-x-0 bottom-0 flex flex-col gap-5 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${i === on ? "translate-y-0 opacity-100 blur-0" : i < on ? "-translate-y-16 opacity-0 blur-sm" : "translate-y-16 opacity-0 blur-sm"}`}>
                    <span className="font-mono text-sm text-[#43B2E5] tabular-nums">{n(i)} / {n(pillars.length - 1)}</span>
                    <h3 className="max-w-[900px] font-display text-[clamp(40px,5.6vw,88px)] leading-[0.95] font-semibold tracking-tight text-white">{p.title}</h3>
                    <p className="max-w-[520px] text-[17px] leading-7 text-white/75 md:text-[19px] md:leading-8">{p.desc}</p>
                  </div>
                ))}
              </div>
              {/* progress rail */}
              <ol className="flex gap-3 lg:flex-col" aria-label={title}>
                {pillars.map((p, i) => {
                  const fill = Math.max(0, Math.min(1, prog * pillars.length - i));
                  return (
                    <li key={p.title} className="flex items-center gap-3">
                      <span className="relative h-[3px] w-14 overflow-hidden rounded-full bg-white/15 lg:w-20">
                        <span className="absolute inset-y-0 start-0 bg-[#43B2E5]" style={{ width: `${fill * 100}%` }} />
                      </span>
                      <span className={`hidden text-sm transition-colors lg:inline ${i === on ? "text-white" : "text-white/40"}`}>{p.title}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Scene 2: ledger room */}
      <div className="relative overflow-hidden">
        {items.map((r, i) => (
          <Image key={`${tab}-${r.img}`} src={r.img} alt="" fill sizes="100vw" aria-hidden
            className={`object-cover blur-[2px] transition-[opacity,transform] duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] ${i === row ? "scale-105 opacity-35" : "scale-115 opacity-0"}`} />
        ))}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#070e1a_0%,rgba(7,14,26,0.7)_30%,rgba(7,14,26,0.85)_100%)]" />

        <div className="container-x section-y relative grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="flex flex-col gap-8">
            <div role="tablist" className="flex flex-wrap gap-x-8 gap-y-3">
              {ledgers.map((x, k) => (
                <button key={x.title} role="tab" aria-selected={k === tab} type="button" onClick={() => { setTab(k); setRow(0); }}
                  className={`font-display text-[clamp(26px,3vw,42px)] leading-tight font-semibold transition-colors ${k === tab ? "text-white" : "text-white/30 hover:text-white/60"}`}>
                  {x.title}
                </button>
              ))}
            </div>
            <ul key={tab} className="flex flex-col border-t border-white/15">
              {items.map((r, i) => (
                <li key={r.title} style={{ animationDelay: `${i * 70}ms` }} className="animate-[why-row_.7s_cubic-bezier(.16,1,.3,1)_both] border-b border-white/15">
                  <button type="button" onMouseEnter={() => setRow(i)} onFocus={() => setRow(i)} onClick={() => setRow(i)}
                    className="group flex w-full items-baseline gap-5 py-5 text-start md:gap-8">
                    <span className={`font-mono text-sm tabular-nums transition-colors ${i === row ? "text-[#43B2E5]" : "text-white/35"}`}>{n(i)}</span>
                    <span className="flex flex-1 flex-col gap-1">
                      <span className={`font-display text-[clamp(20px,1.8vw,26px)] leading-snug font-semibold transition-[color,transform] duration-500 ${i === row ? "text-white ltr:translate-x-2 rtl:-translate-x-2" : "text-white/55"}`}>{r.title}</span>
                      <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${i === row ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <span className="overflow-hidden"><span className="block pt-1 text-[15px] leading-6 text-white/70 ltr:ps-2 rtl:pe-2">{r.body}</span></span>
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className={`size-5 shrink-0 transition-[opacity,transform] duration-500 rtl:-scale-x-100 ${i === row ? "text-[#43B2E5] opacity-100" : "opacity-0"}`} />
                  </button>
                </li>
              ))}
            </ul>
            <Link href={l.href} className="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#43B2E5] hover:text-white">
              {l.more}<ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
            </Link>
          </div>

          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[14px] border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.5)] lg:block" data-no-fx>
            {items.map((r, i) => (
              <Image key={`${tab}-${r.img}-f`} src={r.img} alt="" fill sizes="40vw"
                className={`object-cover transition-[opacity,transform,clip-path] duration-[1s] ease-[cubic-bezier(.16,1,.3,1)] ${i === row ? "scale-100 opacity-100 [clip-path:inset(0)]" : `scale-110 opacity-0 ${rtl ? "[clip-path:inset(0_100%_0_0)]" : "[clip-path:inset(0_0_0_100%)]"}`}`} />
            ))}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgba(7,14,26,0.85),transparent)]" />
            <span className="absolute inset-x-6 bottom-6 font-display text-[22px] font-semibold text-white">{items[row].title}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
