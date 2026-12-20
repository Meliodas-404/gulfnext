"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui";

const ease = [0.16, 1, 0.3, 1] as const;

/** Arabic home hero (Round 2 brief): navy band, no generated artwork, no coordinate tags. */
export function HeroAr() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy-900 text-white">
      {/* Dubai at night under a navy overlay, so the headline always reads. Priority load: it is the LCP image. */}
      <Image src="/img/home-hero-dubai.webp" alt="" fill priority fetchPriority="high" quality={80} sizes="100vw" className="object-cover object-[50%_40%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_55%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_45%,transparent)_45%,color-mix(in_oklab,var(--navy-900)_92%,transparent)_100%)]" />
      <div className="container-x relative flex min-h-[78svh] flex-col justify-end gap-10 pt-40 pb-16 md:pb-20">
        <h1 id="hero-title" className="max-w-[920px] font-display text-[clamp(34px,4.6vw,60px)] leading-[1.25] font-semibold text-white">
          <span className="block overflow-hidden pb-[0.1em]">
            <motion.span className="block" initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.6, ease }}>
              الذكاء الاصطناعي والبرمجيات والسحابة والأمن لمؤسسات الخليج.
            </motion.span>
          </span>
        </h1>
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}
          className="flex max-w-[560px] flex-col gap-7">
          <p className="text-[18px] leading-[32px] text-white/80">
            العربية أولًا، وبياناتك تبقى في الخليج. نصمم ونبني ونشغّل من دبي والرياض.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/ar/contact">تحدث إلينا</Button>
            <Button href="/ar/services" variant="ghost" icon="none">خدماتنا</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
