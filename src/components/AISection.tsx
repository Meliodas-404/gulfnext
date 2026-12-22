import Link from "next/link";
import { ChevronsRight } from "lucide-react";
import { AIOrb } from "@/components/AIOrb";

type T = { l1: string; l2: string; lead: string; tags: [string, string, string, string, string]; a: [string, string]; b: [string, string]; rtl?: boolean };

/** Big editorial AI statement around a glossy orb, with the AI offers floating as tags. */
export function AISection({ t }: { t: T }) {
  const tag = "pointer-events-none absolute hidden text-[13px] font-medium tracking-[0.14em] whitespace-nowrap text-white/75 md:block";
  return (
    <section aria-labelledby="ai-title" className="relative isolate overflow-hidden bg-[#050d1a] text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_65%_at_20%_80%,rgba(15,111,166,0.55)_0%,transparent_70%),radial-gradient(ellipse_40%_40%_at_75%_30%,rgba(67,178,229,0.18)_0%,transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(rgba(255,255,255,0.9)_0.6px,transparent_0.6px)] [background-size:3px_3px]" />
      <div className="relative mx-auto min-h-[760px] max-w-[1440px] px-5 py-24 md:min-h-[860px] md:px-10 lg:min-h-[920px]">
        <AIOrb className="ai-orb absolute top-1/2 left-1/2 aspect-square w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 md:left-[58%] rtl:md:left-[42%]" />

        <span className={`${tag} top-[8%] left-1/2 -translate-x-1/2`}>+ {t.tags[0]} +</span>
        <span className={`${tag} top-[24%] end-[6%]`}>+ {t.tags[1]} +</span>
        <span className={`${tag} top-[54%] start-[6%]`}>+ {t.tags[2]} +</span>
        <span className={`${tag} bottom-[26%] end-[8%]`}>+ {t.tags[3]} +</span>
        <span className={`${tag} bottom-[12%] start-[56%] rtl:start-[66%]`}>+ {t.tags[4]} +</span>

        <h2 id="ai-title" className={`relative z-10 flex flex-col font-display font-semibold text-white ${t.rtl ? "pt-[14vh] text-[clamp(56px,10vw,150px)] leading-[1.15]" : "pt-[14vh] text-[clamp(56px,11vw,172px)] leading-[0.92] tracking-[-0.04em]"}`}>
          <span className="ai-line ms-[6%] md:ms-[10%]">{t.l1}</span>
          <span className="ai-line ms-[14%] md:ms-[32%]" style={{ ["--d" as string]: "0.12s" }}>{t.l2}</span>
        </h2>

        <div className="relative z-10 mt-16 flex max-w-[480px] flex-col gap-8 md:absolute md:bottom-20 md:start-10 md:mt-0">
          <p className="text-[18px] leading-[30px] text-white/75">{t.lead}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={t.a[1]} className="group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#0f6fa6,#43b2e5)] px-5 py-3 text-[15px] font-semibold text-white transition-[filter,transform] duration-300 hover:-translate-y-0.5 hover:brightness-110">
              <ChevronsRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />{t.a[0]}
            </Link>
            <Link href={t.b[1]} className="group inline-flex items-center gap-2 rounded-full bg-white/85 px-5 py-3 text-[15px] font-semibold text-navy-900 transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white">
              <ChevronsRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />{t.b[0]}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
