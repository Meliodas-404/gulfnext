"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui";

const lines = ["AI, software, cloud and security for GCC enterprises."];
const tags = [
  { label: "DUBAI · 25.20°N", cls: "left-[71%] top-[23%]" },
  { label: "RIYADH · 24.71°N", cls: "left-[57%] top-[71%]" },
];
const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] p-2 md:p-3">
      <div className="relative flex w-full min-w-0 flex-col justify-between gap-16 overflow-hidden rounded-sm px-5 pt-32 pb-10 md:px-10 md:pt-[150px] md:pb-14 lg:px-16">
        <div className="absolute inset-0 -z-0 overflow-hidden">
          <Image src="/img/home-hero-chevron.webp" alt="" fill priority quality={85} sizes="100vw" data-parallax="0.15" className="scale-105 object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-900)_85%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_35%,transparent)_42%,color-mix(in_oklab,var(--navy-900)_0%,transparent)_68%)] max-md:bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_25%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_80%,transparent)_100%)]" />
        </div>
        <svg viewBox="0 0 800 876" aria-hidden className="pointer-events-none absolute top-0 left-[44%] hidden h-full w-auto lg:block">
          <path d="M60 0 L520 438 L60 876" fill="none" stroke="#FFFFFFD9" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M260 0 L720 438 L260 876" fill="none" stroke="#2FB7AE80" strokeWidth="1.5" />
        </svg>
        {tags.map((t, i) => (
          <motion.span
            key={t.label}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.15, duration: 0.8, ease }}
            className={`absolute hidden rounded-sm border border-white/60 px-2.5 py-1.5 font-mono text-xs tracking-[0.1em] text-white lg:inline-block ${t.cls}`}
          >
            {t.label}
          </motion.span>
        ))}
        <div className="relative flex max-w-[900px] flex-col gap-6">
        <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }}
          className="font-mono text-xs tracking-[0.18em] text-[#2FB7AE] uppercase">Engineering what&apos;s next</motion.p>
        <h1 id="hero-title" className="relative font-display text-[clamp(38px,5.4vw,80px)] leading-[1.04] font-semibold tracking-[-0.03em] text-white">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.12, duration: 1, ease }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease }}
          className="relative flex max-w-[440px] flex-col gap-7"
        >
          <p className="text-[17px] leading-[28px] text-white/85 md:text-[19px] md:leading-[30px]">
            Arabic first, with your data kept in the Gulf. We design it, build it and run it from Dubai and Riyadh.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Talk to us</Button>
            <Button href="/services" variant="ghost" icon="none">Our services</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
