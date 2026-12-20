"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global { interface Window { __lenis?: Lenis } }

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Also runs the site wide scroll animations on every route change:
 *  [data-reveal]          fade up when entering the viewport (batched, staggered)
 *  [data-parallax="0.2"]  vertical parallax, value = speed
 *  [data-count="38"]      count up numbers
 *  [data-words]           words light up as you scroll (manifesto)
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), touchMultiplier: 1.4 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = undefined; };
  }, []);

  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;

      // Round 2 brief: no reveal effect may hide content. Sections, headings and photos render
      // as they are; motion is limited to smooth scroll, hover states and marquees.

      // Velocity marquees: speed up and skew with scroll speed.
      gsap.utils.toArray<HTMLElement>("[data-velocity]").forEach((el) => {
        const track = el.querySelector<HTMLElement>("[data-velocity-track]");
        if (!track) return;
        const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
        const skew = gsap.quickTo(track, "skewX", { duration: 0.4, ease: "power3" });
        ScrollTrigger.create({
          trigger: el, start: "top bottom", end: "bottom top",
          onUpdate: (s) => {
            const v = s.getVelocity();
            loop.timeScale(1 + Math.min(Math.abs(v) / 300, 6) * (v < 0 ? -1 : 1));
            skew(gsap.utils.clamp(-12, 12, v / -200));
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.2");
        gsap.fromTo(el, { yPercent: -speed * 50 }, {
          yPercent: speed * 50, ease: "none",
          scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count || "0");
        const suffix = el.dataset.suffix || "";
        const prefix = el.dataset.prefix || "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.6, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = prefix + (end % 1 ? obj.v.toFixed(2) : Math.round(obj.v)) + suffix; },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>("[data-w]");
        gsap.fromTo(words, { opacity: 0.18 }, {
          opacity: 1, stagger: 0.05, ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        });
      });
    });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { window.clearTimeout(id); ctx.revert(); };
  }, [pathname]);

  return null;
}
