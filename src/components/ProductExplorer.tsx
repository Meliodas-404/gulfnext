"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Landmark, GraduationCap, Building2, FileText, ShoppingBag, Truck, Factory, HardHat, HeartPulse, RadioTower, type LucideIcon } from "lucide-react";
import type { IndustryTab } from "@/components/IndustryFeatures";

const icons: Record<string, LucideIcon> = {
  bank: Landmark, education: GraduationCap, corporate: Building2, gov: FileText, retail: ShoppingBag,
  trading: Truck, manufacturing: Factory, contracting: HardHat, health: HeartPulse, telecom: RadioTower,
};

export type Product = { id: string; name: string; logo: string; tagline: string; href: string; cta: string; tall?: boolean; industries: IndustryTab[] };

/** Product, then industry, then feature: three levels, one photo that follows the choice. */
export function ProductExplorer({ title, intro, products, labels }: { title: string; intro: string; products: Product[]; labels: { products: string; industries: string; step1: string; step2: string; step3: string } }) {
  const [p, setP] = useState(0);
  const [ind, setInd] = useState(0);
  const [feat, setFeat] = useState(0);
  const prod = products[p];
  const cur = prod.industries[ind] ?? prod.industries[0];
  const f = cur.features[feat] ?? cur.features[0];

  const Step = ({ n, t }: { n: string; t: string }) => (
    <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] text-white/55"><span className="grid size-5 place-items-center rounded-full border border-white/30 text-[10px]">{n}</span>{t}</p>
  );

  return (
    <section id="platforms" aria-labelledby="plat-title" className="scroll-mt-28 bg-navy-900 text-white">
      <div className="container-x section-y flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="plat-title" className="h2 text-white">{title}</h2>
          <p className="max-w-[420px] text-[17px] leading-7 text-white/75">{intro}</p>
        </div>

        {/* 1. Product */}
        <div className="flex flex-col gap-3">
          <Step n="1" t={labels.step1} />
          <div role="tablist" aria-label={labels.products} className="grid gap-3 md:grid-cols-3">
            {products.map((x, i) => {
              const on = i === p;
              return (
                <button key={x.id} role="tab" aria-selected={on} onClick={() => { setP(i); setInd(0); setFeat(0); }}
                  className={clsx("group flex items-center gap-4 rounded-sm border p-4 text-start transition-[border-color,background-color] duration-300",
                    on ? "border-[#43B2E5] bg-[#43B2E5]/10" : "border-white/15 hover:border-white/40 hover:bg-white/[0.03]")}>
                  <Image src={x.logo} alt="" width={56} height={56} className="size-12 shrink-0 rounded-sm transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 md:size-14" />
                  <span className="flex flex-col gap-1">
                    <span className={clsx("font-display text-[24px] leading-7 font-semibold", on ? "text-[#43B2E5]" : "text-white")}>{x.name}</span>
                    <span className="text-[14px] leading-5 text-white/65">{x.tagline}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Industry */}
        <div className="flex flex-col gap-3">
          <Step n="2" t={labels.step2} />
          <div role="tablist" aria-label={labels.industries} className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {prod.industries.map((x, i) => {
              const Icon = icons[x.icon] ?? Building2;
              const on = i === ind;
              return (
                <button key={`${prod.id}-${x.id}`} role="tab" aria-selected={on} onClick={() => { setInd(i); setFeat(0); }}
                  className={clsx("flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 text-[15px] font-medium transition-colors",
                    on ? "border-[#43B2E5] bg-[#43B2E5] text-navy-900" : "border-white/20 text-white/85 hover:border-white/50")}>
                  <Icon aria-hidden className="size-[18px]" strokeWidth={1.8} />{x.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Feature + photo */}
        <div className={clsx("grid gap-8 lg:gap-12", prod.tall ? "lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]")}>
          <div className={clsx("relative w-full overflow-hidden rounded-sm bg-white/5 shadow-[0_40px_100px_rgba(67,178,229,0.18)]", prod.tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
            {prod.industries.flatMap((x, i) => x.features.map((y, j) => {
              const on = i === ind && j === feat;
              return (
                <Image key={y.img} src={y.img} alt={on ? y.alt : ""} aria-hidden={!on} fill sizes="(min-width:1024px) 640px, 100vw" loading="lazy"
                  className={clsx("object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)]", on ? "scale-100 opacity-100" : "scale-[1.05] opacity-0")} />
              );
            }))}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(11,31,58,0.8)_100%)]" />
            <div key={`${p}-${ind}-${feat}`} className="scenario-msg absolute start-5 bottom-5 end-5 flex flex-col gap-1">
              <span className="text-[12px] tracking-[0.1em] text-[#43B2E5]">{prod.name} · {cur.label}</span>
              <span className="text-[18px] font-semibold text-white">{f.t}</span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Step n="3" t={labels.step3} />
            <p key={`${p}-${ind}`} className="scenario-msg text-[17px] leading-7 text-white/90">{cur.lead}</p>
            <ol className="flex flex-col border-t border-white/15">
              {cur.features.map((y, j) => {
                const on = j === feat;
                return (
                  <li key={y.t} className="border-b border-white/15">
                    <button type="button" onClick={() => setFeat(j)} onPointerEnter={(e) => e.pointerType === "mouse" && setFeat(j)} aria-pressed={on}
                      className={clsx("group flex w-full gap-5 py-5 text-start transition-[padding] duration-300", on && "ps-2")}>
                      <span aria-hidden className={clsx("w-8 shrink-0 font-display text-[22px] leading-7 font-semibold", on ? "text-[#43B2E5]" : "text-white/40")}>{String(j + 1).padStart(2, "0")}</span>
                      <span className="flex flex-col gap-1.5">
                        <span className={clsx("font-display text-[20px] leading-7 font-semibold", on ? "text-white" : "text-white/70 group-hover:text-white")}>{y.t}</span>
                        <span className={clsx("grid text-[15px] leading-6 text-white/70 transition-[grid-template-rows,opacity] duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <span className="overflow-hidden">{y.d}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <Link href={prod.href} className="group mt-2 inline-flex w-fit items-center gap-2 rounded-sm bg-[#43B2E5] px-5 py-3 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-white">
              {prod.cta}<ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
