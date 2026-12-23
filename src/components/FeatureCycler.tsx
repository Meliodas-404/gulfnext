"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Languages, Globe, Mic, Eye, ListOrdered, ShoppingBag, BookOpen, RefreshCw, Settings, type LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [Languages, Globe, Mic, Eye, ListOrdered, ShoppingBag, BookOpen, RefreshCw, Settings];

/**
 * Feature list that plays itself: each feature gets a few seconds, a progress bar fills,
 * and the kiosk scene shows what Joya would say. Hover or tap takes over.
 */
export function FeatureCycler({ id, title, lead, items, img, tag }: {
  id: string; title: string; lead: string; img: string; tag: string;
  items: { title: string; desc: string; say: string }[];
}) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLElement>(null);
  const DUR = 5200;

  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((x) => (x + 1) % items.length), DUR);
    return () => window.clearTimeout(t);
  }, [i, hold, seen, items.length]);

  const cur = items[i];
  return (
    <section ref={box} aria-labelledby={id} className="section-y">
      <div className="container-x flex flex-col gap-12">
        <div data-reveal className="flex max-w-[720px] flex-col gap-4">
          <h2 id={id} className="h2 text-fg">{title}</h2>
          <p className="text-[17px] leading-7 text-muted">{lead}</p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <ol className="flex flex-col" onPointerLeave={() => setHold(false)}>
            {items.map((f, k) => {
              const on = k === i;
              const Icon = icons[k % icons.length];
              return (
                <li key={f.title} className="border-b border-line first:border-t">
                  <button type="button" onClick={() => { setI(k); setHold(true); }} onPointerEnter={(e) => { if (e.pointerType === "mouse") { setI(k); setHold(true); } }} aria-pressed={on}
                    className="group relative flex w-full items-start gap-4 py-4 text-start">
                    <span className={clsx("grid size-10 shrink-0 place-items-center rounded-sm transition-colors", on ? "bg-primary text-on-primary" : "bg-surface-2 text-accent")}><Icon aria-hidden className="size-5" strokeWidth={1.7} /></span>
                    <span className="flex flex-1 flex-col gap-1">
                      <span className={clsx("font-display text-[18px] leading-6 font-semibold", on ? "text-fg" : "text-fg/70 group-hover:text-fg")}>{f.title}</span>
                      <span className={clsx("grid text-[15px] leading-6 text-muted transition-[grid-template-rows,opacity] duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}><span className="overflow-hidden">{f.desc}</span></span>
                    </span>
                    <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden">
                      {on && <span key={`${i}-${hold}`} className={clsx("block h-full bg-primary", hold || !seen ? "w-full" : "fx-progress")} style={{ animationDuration: `${DUR}ms` }} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#0e0d10] lg:sticky lg:top-24 lg:aspect-auto lg:h-[620px]">
            <Image src={img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(14,13,16,0.85)_100%)]" />
            <span className="absolute start-5 top-5 rounded-full bg-black/50 px-3 py-1.5 text-[11px] tracking-[0.12em] text-white backdrop-blur">{tag}</span>
            <div key={i} className="scenario-msg absolute inset-x-5 bottom-5 flex flex-col gap-2 rounded-2xl border border-white/12 bg-[#18171c]/85 p-4 text-white backdrop-blur" aria-live="polite">
              <span className="text-[11px] tracking-[0.12em] text-[#0BB58C]">{cur.title.toUpperCase()}</span>
              <p className="text-[15px] leading-6">{cur.say}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
