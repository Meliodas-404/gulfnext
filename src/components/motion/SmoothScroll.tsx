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
 *  [data-drift]           slow parallax, done in CSS with a native scroll timeline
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

      const rtl = document.querySelector("[dir=rtl]") !== null;
      const main = document.getElementById("main");

      // 1. Hero exit: the first section's text drifts up and eases back as you scroll past it.
      const hero = main?.querySelector<HTMLElement>("section");
      const heroText = hero?.querySelector<HTMLElement>("h1")?.parentElement;
      if (hero && heroText && hero.getBoundingClientRect().top < window.innerHeight) {
        gsap.to(heroText, {
          y: -90, opacity: 0.35, ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      }

      // 2. Dark bands open like a curtain as they arrive (not the first section).
      gsap.utils.toArray<HTMLElement>("main section.bg-navy-900, main section[class*='bg-[#0e0d10]']").forEach((el) => {
        if (el === hero) return;
        gsap.fromTo(el, { clipPath: "inset(5% 4% 0% 4% round 24px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: 0.5 },
        });
      });

      // 3. Framed photos tilt up into place.
      gsap.utils.toArray<HTMLElement>(".brand-frame").forEach((el) => {
        gsap.fromTo(el, { rotateX: 12, y: 70, scale: 0.94, transformPerspective: 1100, transformOrigin: "50% 100%" }, {
          rotateX: 0, y: 0, scale: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: 0.6 },
        });
      });

      // 4. Numbered lists and step rows slide in one after another (skips items already animated in CSS).
      gsap.utils.toArray<HTMLElement>("main ol").forEach((ol) => {
        const items = Array.from(ol.children).filter((li): li is HTMLElement => li instanceof HTMLElement && !li.hasAttribute("data-reveal") && !li.closest("[data-rise]"));
        if (items.length < 2) return;
        gsap.from(items, {
          x: rtl ? 48 : -48, duration: 0.8, ease: "power3.out", stagger: 0.09,
          scrollTrigger: { trigger: ol, start: "top 85%", once: true },
        });
      });

      // 5. Industry band columns stagger up.
      gsap.utils.toArray<HTMLElement>("main ul.snap-x").forEach((ul) => {
        gsap.from(ul.children, {
          y: 70, duration: 0.9, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: ul, start: "top 90%", once: true },
        });
      });

      // 6. Inner page heroes get the landing page treatment: the headline rises word by word on load
      //    and the hero picture slowly zooms out and sinks as you scroll away.
      const home = pathname === "/" || pathname === "/ar";
      if (!home && hero) {
        const h1 = hero.querySelector<HTMLElement>("h1");
        if (h1 && !h1.dataset.split) {
          const split = new SplitText(h1, { type: "lines,words", mask: "lines" });
          h1.dataset.split = "1";
          gsap.from(split.words, { yPercent: 110, rotate: 3, duration: 1, ease: "expo.out", stagger: 0.045, delay: 0.1 });
          const rest = h1.parentElement ? Array.from(h1.parentElement.children).filter((c) => c !== h1) : [];
          if (rest.length) gsap.from(rest, { y: 28, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.45 });
        }
        // Joya's portrait and the live Beto keep their own framing: zooming would crop them.
        const pic = hero.querySelector("[data-joya-stage], canvas") ? null : hero.querySelector<HTMLElement>("img, video");
        if (pic && pic.getBoundingClientRect().width > window.innerWidth * 0.4) {
          gsap.fromTo(pic, { scale: 1.12 }, { scale: 1, yPercent: 8, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
        }
      }

      // 7. Card and tile grids rise into place one after another (transform only, nothing starts hidden).
      gsap.utils.toArray<HTMLElement>("main section ul").forEach((ul) => {
        if (ul === hero?.querySelector("ul") || ul.closest("[data-rise], [data-no-fx], nav, header, footer, .snap-x") || ul.classList.contains("snap-x")) return;
        const items = Array.from(ul.children).filter((li): li is HTMLElement => li instanceof HTMLElement && !li.hasAttribute("data-reveal"));
        if (items.length < 3 || ul.getBoundingClientRect().height < 120) return;
        gsap.from(items, {
          y: 60, rotate: rtl ? -1.2 : 1.2, duration: 0.95, ease: "power3.out", stagger: 0.07, clearProps: "transform",
          scrollTrigger: { trigger: ul, start: "top 88%", once: true },
        });
      });

      // 8. Large photos drift slower than the page, so every section has depth like the landing page.
      gsap.utils.toArray<HTMLElement>("main section .overflow-hidden").forEach((box) => {
        if (box.closest("section") === hero || box.closest("[data-no-fx]")) return;
        const r = box.getBoundingClientRect();
        if (r.width < window.innerWidth * 0.35 || r.height < 260) return;
        const img = box.querySelector<HTMLElement>(":scope > img, :scope > div > img, :scope > video");
        if (!img) return;
        // Moves with the CSS translate property so it never fights the photo's own transform animations.
        img.classList.add("fx-par");
        gsap.fromTo(img, { "--py": "-6%" }, { "--py": "6%", ease: "none", scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      });

      // 9. Deeper scenes on the services, industry and product pages.
      if (/^(\/ar)?\/(services|industries|platforms|about)/.test(pathname)) {
        const sections = gsap.utils.toArray<HTMLElement>("main section").filter((s) => s !== hero && !s.closest("[data-no-fx]"));

        // a. Wide photos open from a framed window to full width as they scroll in, and the photo eases back.
        gsap.utils.toArray<HTMLElement>("main section .overflow-hidden").forEach((box) => {
          if (box.closest("section") === hero || box.closest("[data-no-fx]")) return;
          const r = box.getBoundingClientRect();
          if (r.width < window.innerWidth * 0.6 || r.height < 200) return;
          gsap.fromTo(box, { clipPath: "inset(10% 14% 10% 14% round 28px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none",
            scrollTrigger: { trigger: box, start: "top bottom", end: "center 60%", scrub: 0.6 },
          });
        });

        // b. Section headings travel sideways a little as the section passes, giving each band its own pace.
        sections.forEach((s, i) => {
          const h = s.querySelector<HTMLElement>("h2");
          if (!h) return;
          const dir = (i % 2 ? 1 : -1) * (rtl ? -1 : 1);
          gsap.fromTo(h, { x: dir * 50 }, { x: dir * -20, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: 0.8 } });
        });

        // c. Side photos in alternating rows swing in on a 3D hinge.
        gsap.utils.toArray<HTMLElement>("main section[id] .overflow-hidden").forEach((box, i) => {
          if (box.closest("section") === hero || box.closest("[data-no-fx]")) return;
          const r = box.getBoundingClientRect();
          if (r.width >= window.innerWidth * 0.6 || r.width < 220 || r.height < 180) return;
          gsap.fromTo(box, { rotateY: (i % 2 ? -18 : 18) * (rtl ? -1 : 1), rotateX: 6, scale: 0.9, transformPerspective: 1200 }, {
            rotateY: 0, rotateX: 0, scale: 1, ease: "none",
            scrollTrigger: { trigger: box, start: "top bottom", end: "top 45%", scrub: 0.6 },
          });
        });

        // d. Dark bands get a soft light that follows the pointer.
        if (window.matchMedia("(pointer: fine)").matches) {
          sections.filter((s) => s.matches(".bg-navy-900, [class*='bg-[#07'], [class*='bg-[#0e']")).forEach((s) => {
            const glow = document.createElement("div");
            glow.setAttribute("aria-hidden", "true");
            glow.className = "fx-glow";
            if (getComputedStyle(s).position === "static") s.style.position = "relative";
            s.style.isolation = "isolate";
            s.prepend(glow);
            const move = (e: PointerEvent) => { const r = s.getBoundingClientRect(); glow.style.setProperty("--mx", `${e.clientX - r.left}px`); glow.style.setProperty("--my", `${e.clientY - r.top}px`); glow.style.opacity = "1"; };
            const leave = () => { glow.style.opacity = "0"; };
            s.addEventListener("pointermove", move); s.addEventListener("pointerleave", leave);
            ScrollTrigger.create({ trigger: s, onKill: () => { s.removeEventListener("pointermove", move); s.removeEventListener("pointerleave", leave); glow.remove(); } });
          });
        }
      }


      // 10. About: card, agenda and leader grids fold up in 3D one after another as you scroll,
      //     and long story paragraphs light up line by line. (Animates the child, since the li has its own CSS rise.)
      if (/^(\/ar)?\/about/.test(pathname)) {
        gsap.utils.toArray<HTMLElement>("main section ul").forEach((ul) => {
          if (ul.closest("section") === hero || ul.closest("nav, footer, [data-no-fx]")) return;
          const kids = Array.from(ul.children).map((li) => li.firstElementChild).filter((c): c is HTMLElement => c instanceof HTMLElement);
          if (kids.length < 2) return;
          kids.forEach((c, i) => {
            gsap.fromTo(c, { rotateX: 28, y: 90, scale: 0.9, transformPerspective: 1100, transformOrigin: "50% 100%" }, {
              rotateX: 0, y: 0, scale: 1, ease: "none",
              scrollTrigger: { trigger: ul, start: `top+=${(i % 5) * 30} bottom`, end: `top+=${(i % 5) * 30} 50%`, scrub: 0.7 },
            });
          });
        });
        gsap.utils.toArray<HTMLElement>("main section p").forEach((p) => {
          if (p.closest("section") === hero || (p.textContent || "").length < 120 || p.closest("li, [data-no-fx]")) return;
          const split = new SplitText(p, { type: "lines" });
          gsap.fromTo(split.lines, { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 55%", scrub: true } });
        });
      }


      // 11. Contact: the choice cards flip in, the form and the offices swing in from opposite sides,
      //     fields rise one by one, a light follows the pointer over the form, and the send button leans toward the pointer.
      if (/^(\/ar)?\/contact/.test(pathname)) {
        const cards = gsap.utils.toArray<HTMLElement>("main [role=radiogroup] > *");
        if (cards.length) gsap.from(cards, { rotateY: rtl ? 70 : -70, y: 60, transformPerspective: 1000, transformOrigin: rtl ? "100% 50%" : "0% 50%", duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.25, clearProps: "transform" });

        const form = document.querySelector<HTMLElement>("main form");
        const panel = form?.closest<HTMLElement>(".grid > *");
        const side = panel?.nextElementSibling as HTMLElement | null;
        [[panel, rtl ? 1 : -1], [side, rtl ? -1 : 1]].forEach(([el, d]) => {
          if (!(el instanceof HTMLElement)) return;
          gsap.fromTo(el, { x: (d as number) * 80, rotateY: (d as number) * -10, transformPerspective: 1400 }, {
            x: 0, rotateY: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: 0.6 },
          });
        });
        if (form) {
          const fields = Array.from(form.querySelectorAll<HTMLElement>("input, textarea, select, button")).map((f) => f.closest<HTMLElement>("div") ?? f);
          gsap.from(Array.from(new Set(fields)), { y: 30, duration: 0.8, ease: "power3.out", stagger: 0.06, clearProps: "transform", scrollTrigger: { trigger: form, start: "top 85%", once: true } });
        }
        if (window.matchMedia("(pointer: fine)").matches) {
          if (panel) {
            const glow = document.createElement("div"); glow.setAttribute("aria-hidden", "true"); glow.className = "fx-glow";
            if (getComputedStyle(panel).position === "static") panel.style.position = "relative";
            panel.style.isolation = "isolate"; panel.prepend(glow);
            const move = (e: PointerEvent) => { const r = panel.getBoundingClientRect(); glow.style.setProperty("--mx", `${e.clientX - r.left}px`); glow.style.setProperty("--my", `${e.clientY - r.top}px`); glow.style.opacity = "1"; };
            const leave = () => { glow.style.opacity = "0"; };
            panel.addEventListener("pointermove", move); panel.addEventListener("pointerleave", leave);
            ScrollTrigger.create({ trigger: panel, onKill: () => { panel.removeEventListener("pointermove", move); panel.removeEventListener("pointerleave", leave); glow.remove(); } });
          }
          const send = form?.querySelector<HTMLElement>("button[type=submit]");
          if (send) {
            const qx = gsap.quickTo(send, "x", { duration: 0.4, ease: "power3" }), qy = gsap.quickTo(send, "y", { duration: 0.4, ease: "power3" });
            const zone = send.parentElement ?? send;
            const move = (e: PointerEvent) => { const r = send.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.25); qy((e.clientY - r.top - r.height / 2) * 0.35); };
            const leave = () => { qx(0); qy(0); };
            zone.addEventListener("pointermove", move); zone.addEventListener("pointerleave", leave);
            ScrollTrigger.create({ trigger: send, onKill: () => { zone.removeEventListener("pointermove", move); zone.removeEventListener("pointerleave", leave); } });
          }
        }
      }


      // 12. Careers: the team photo starts as a small window under the headline, then the screen holds
      //     while it opens to fill the view, and the photo itself eases back as it grows.
      if (/^(\/ar)?\/careers\/?$/.test(pathname) && window.matchMedia("(min-width: 768px)").matches) {
        const wrap = document.querySelector<HTMLElement>("main > div.container-x");
        const frame = wrap?.querySelector<HTMLElement>(".overflow-hidden") ?? wrap?.firstElementChild as HTMLElement | null;
        const img = frame?.querySelector<HTMLElement>("img");
        if (wrap && frame) {
          const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 12%", end: "+=90%", scrub: 0.7, pin: true } });
          // clip-path and the CSS scale property only, so the figure's own CSS entrance animations keep working.
          tl.fromTo(frame, { clipPath: "inset(18% 26% 18% 26% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none" }, 0);
          if (img) { const z = { s: 1.35 }; tl.to(z, { s: 1, ease: "none", onUpdate: () => { img.style.scale = String(z.s); } }, 0); img.style.scale = "1.35"; }
          if (hero) {
            const text = hero.querySelector<HTMLElement>("h1")?.parentElement;
            if (text) gsap.to(text, { y: -120, opacity: 0.2, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "top 12%", scrub: 0.6 } });
          }
        }
      }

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
