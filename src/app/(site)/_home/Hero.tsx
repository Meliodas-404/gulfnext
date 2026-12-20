"use client";
import { HeroImage } from "@/components/HeroImage";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Home hero (Round 2 brief): navy band, no generated artwork, no coordinate tags.
 * The headline rises once in about 0.6 s, then the buttons fade in. A real skyline
 * photograph or short muted video goes behind the navy overlay once the client supplies it.
 */
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy-900 text-white">
      {/* Dubai skyline. Priority load: it is the LCP image. */}
      <HeroImage name="home-hero-skyline" position="52% 22%" />
      {/* Glass blend instead of a flat tint: the photo stays crisp across the sky and tower, and turns into
          frosted glass where the text sits. One masked backdrop blur layer, no extra images. */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_31_58/0.18)_0%,transparent_35%,rgb(11_31_58/0.22)_100%)]" />
      <div aria-hidden className="hero-glass absolute inset-0 bg-[rgb(11_31_58/0.22)] backdrop-blur-[10px] backdrop-saturate-[1.3] [mask-image:linear-gradient(to_top_right,#000_18%,rgb(0_0_0/0.7)_34%,transparent_60%)] max-md:[mask-image:linear-gradient(to_top,#000_32%,transparent_68%)]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top_right,rgb(255_255_255/0.07)_0%,transparent_55%)] mix-blend-overlay" />
      <div className="container-x relative flex min-h-[100svh] flex-col justify-end gap-10 pt-40 pb-16 md:pb-24">
        <h1 id="hero-title" className="max-w-[920px] font-display text-[clamp(36px,4.8vw,64px)] leading-[1.08] font-semibold tracking-[-0.02em] text-white [text-shadow:0_2px_24px_rgb(11_31_58/0.45)]">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.6, ease }}>
              AI, software, cloud and security for GCC enterprises.
            </motion.span>
          </span>
        </h1>
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}
          className="flex max-w-[560px] flex-col gap-7">
          <p className="text-[18px] leading-[30px] text-white/90 [text-shadow:0_1px_12px_rgb(11_31_58/0.6)]">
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
