"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import {
  Landmark, GraduationCap, Building2, FileText, ShoppingBag, Truck, Factory, HardHat, HeartPulse, RadioTower, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  bank: Landmark, education: GraduationCap, corporate: Building2, gov: FileText, retail: ShoppingBag,
  trading: Truck, manufacturing: Factory, contracting: HardHat, health: HeartPulse, telecom: RadioTower,
};

export type Feature = { t: string; d: string; img: string; alt: string };
export type IndustryTab = { id: string; label: string; icon: string; lead: string; features: Feature[] };

/** Pick an industry, then a feature: the photo follows the chosen feature. */
export function IndustryFeatures({ id, title, intro, industries, tabsLabel, tall = false }: { id: string; title: string; intro: string; industries: IndustryTab[]; tabsLabel: string; tall?: boolean }) {
  const [ind, setInd] = useState(0);
  const [feat, setFeat] = useState(0);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const pick = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      const i = industries.findIndex((x) => `${id}-${x.id}` === key);
      if (i < 0) return;
      setInd(i); setFeat(0);
      root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("industry-pick", pick);
    return () => window.removeEventListener("industry-pick", pick);
  }, [id, industries]);
  const cur = industries[ind];
  const f = cur.features[feat] ?? cur.features[0];

  return (
    <section ref={root} id={`${id}-section`} aria-labelledby={id} className="section-y scroll-mt-20 bg-surface-2">
      <div className="container-x flex flex-col gap-10">
        <div data-reveal className="flex max-w-[720px] flex-col gap-4">
          <h2 id={id} className="h2 text-fg">{title}</h2>
          <p className="text-[17px] leading-7 text-muted">{intro}</p>
        </div>

        <div role="tablist" aria-label={tabsLabel} className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {industries.map((x, i) => {
            const Icon = icons[x.icon] ?? Building2;
            const on = i === ind;
            return (
              <button key={x.id} role="tab" aria-selected={on} aria-controls={`${id}-panel`} id={`${id}-tab-${i}`}
                onClick={() => { setInd(i); setFeat(0); }}
                className={clsx("flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-3 text-[15px] font-medium transition-colors",
                  on ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-bg text-fg hover:border-primary hover:text-accent")}>
                <Icon aria-hidden className="size-[18px]" strokeWidth={1.8} />{x.label}
              </button>
            );
          })}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${ind}`} className={clsx("grid gap-8 lg:gap-14", tall ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]")}>
          <div className={clsx("relative w-full overflow-hidden rounded-sm bg-navy-900 shadow-[0_30px_80px_rgba(11,31,58,0.18)]", tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
            {industries.flatMap((x, i) => x.features.map((y, j) => {
              const on = i === ind && j === feat;
              return (
                <Image key={y.img} src={y.img} alt={on ? y.alt : ""} aria-hidden={!on} fill sizes="(min-width:1024px) 640px, 100vw"
                  loading={i === 0 ? "eager" : "lazy"}
                  className={clsx("object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)]", on ? "scale-100 opacity-100" : "scale-[1.05] opacity-0")} />
              );
            }))}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(11,31,58,0.75)_100%)]" />
            <p key={`${ind}-${feat}`} className="scenario-msg absolute start-5 bottom-5 end-5 text-[17px] font-semibold text-white">{f.t}</p>
          </div>

          <div className="flex flex-col gap-6">
            <p key={cur.id} className="scenario-msg text-[17px] leading-7 text-fg">{cur.lead}</p>
            <ol className="flex flex-col border-t border-line">
              {cur.features.map((y, j) => {
                const on = j === feat;
                return (
                  <li key={y.t} className="border-b border-line">
                    <button type="button" onClick={() => setFeat(j)} onPointerEnter={(e) => e.pointerType === "mouse" && setFeat(j)} aria-pressed={on}
                      className={clsx("group flex w-full gap-5 py-5 text-start transition-[padding] duration-300", on && "ps-2")}>
                      <span aria-hidden className={clsx("w-8 shrink-0 font-display text-[22px] leading-7 font-semibold", on ? "text-accent" : "text-subtle")}>{String(j + 1).padStart(2, "0")}</span>
                      <span className="flex flex-col gap-1.5">
                        <span className={clsx("font-display text-[20px] leading-7 font-semibold", on ? "text-fg" : "text-fg/75 group-hover:text-fg")}>{y.t}</span>
                        <span className={clsx("grid text-[15px] leading-6 text-muted transition-[grid-template-rows,opacity] duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <span className="overflow-hidden">{y.d}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
