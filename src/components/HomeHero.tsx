import { Button } from "@/components/ui";
import { HeroRibbons } from "@/components/HeroRibbons";

type T = { tag: string; h1: string; lead: string; cta: string; ctaHref: string; more: string; moreHref: string; facts: [string, string][]; rtl?: boolean };

/**
 * Home hero: deep navy with flowing light ribbons (Three.js), a faint Dubai skyline along the
 * bottom, and the headline sized to sit low and left, in the spirit of an editorial agency hero.
 */
export function HomeHero({ t }: { t: T }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#050d1a] text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_70%_40%,#0d2a4d_0%,#050d1a_70%)]" />
      <HeroRibbons />
      {/* Dubai skyline as a quiet silhouette along the bottom edge */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/home-hero-skyline-960.webp" srcSet="/img/home-hero-skyline-960.webp 960w, /img/home-hero-skyline.webp 2000w" sizes="100vw" alt="" aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] w-full object-cover object-[50%_62%] opacity-[0.22] mix-blend-screen [mask-image:linear-gradient(to_top,#000_10%,transparent_95%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,#050d1a,transparent)]" />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-between gap-10 pt-[120px] pb-10 md:pt-[140px] md:pb-12">
        <span className="hero-rest inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] text-white/80 backdrop-blur">
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#43B2E5] opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-[#43B2E5]" /></span>
          {t.tag}
        </span>

        <div className="flex flex-col gap-10">
          <h1 id="hero-title" className={`max-w-[1120px] font-display text-[clamp(42px,6.4vw,96px)] font-semibold text-white ${t.rtl ? "leading-[1.2]" : "leading-[1.02] tracking-[-0.03em]"}`}>
            <span className="block overflow-hidden pb-[0.08em]"><span className="hero-line block">{t.h1}</span></span>
          </h1>
          <div className="flex flex-col gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-[560px] flex-col gap-6">
              <p className="hero-rest text-[18px] leading-[30px] text-white/80">{t.lead}</p>
              <div className="hero-rest flex flex-wrap gap-3">
                <Button href={t.ctaHref}>{t.cta}</Button>
                <Button href={t.moreHref} variant="ghost" icon="none">{t.more}</Button>
              </div>
            </div>
            <dl className="hero-rest flex gap-10">
              {t.facts.map(([n, l]) => (
                <div key={l} className="flex flex-col gap-1.5">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-[44px] leading-none font-semibold text-white">{n}</dd>
                  <dd className="max-w-[150px] text-[14px] leading-5 text-white/65">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
