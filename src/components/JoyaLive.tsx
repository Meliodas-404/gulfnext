import Image from "next/image";
import { Button } from "@/components/ui";

/** Joya at the reception, in her GulfNext uniform, with a bilingual caption. */
export function JoyaLive({ c }: { c: { title: string; lead: string; steps: [string, string][]; cta: string; href: string; capAr: string; capEn: string; label: string } }) {
  return (
    <section aria-labelledby="joya-live" className="bg-navy-900 text-white">
      <div className="container-x section-y grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20">
        <div className="flex flex-col gap-6">
          <h2 id="joya-live" className="h2 text-white">{c.title}</h2>
          <p className="max-w-[560px] text-[17px] leading-7 text-white/75">{c.lead}</p>
          <ol className="flex flex-col gap-4 border-t border-white/12 pt-6">
            {c.steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#0BB58C]/60 font-display text-[15px] font-semibold text-[#0BB58C]">{i + 1}</span>
                <span className="flex flex-col gap-0.5"><span className="font-display text-[18px] font-semibold">{t}</span><span className="text-[15px] leading-6 text-white/65">{d}</span></span>
              </li>
            ))}
          </ol>
          <div><Button href={c.href}>{c.cta}</Button></div>
        </div>
        {/* A phone: Joya only ever appears on a device. */}
        <div className="mx-auto w-full max-w-[380px] rounded-[48px] border border-white/25 bg-[#0a141c] p-3 shadow-[0_40px_100px_rgba(11,181,140,0.18)]">
        <div className="relative aspect-[9/17] w-full overflow-hidden rounded-[36px] bg-navy-700">
          <span aria-hidden className="absolute start-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black rtl:translate-x-1/2" />
          <Image src="/img/joya-gcc-lobby.webp" alt="" fill sizes="420px" className="object-cover" />
          <span className="joya-sway absolute inset-x-0 bottom-0 top-[4%]">
            <Image src="/img/joya-gcc-hotel.webp" alt={c.label} fill sizes="420px" className="object-contain object-bottom" />
          </span>
          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1 rounded-2xl bg-navy-900/80 p-4 backdrop-blur">
            <p lang="ar" dir="rtl" className="font-arabic text-[15px] leading-6">{c.capAr}</p>
            <p className="text-[13px] leading-5 text-white/75">{c.capEn}</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
