"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide pointer and heading effects, applied by selector so every page gets them:
 * word-by-word headings, tilt on photo cards and a pointer light on dark bands.
 * Mouse only; nothing runs for touch or reduce motion.
 */
export function MotionFX() {
  const path = usePathname();
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce) return;
    const main = document.getElementById("main"); if (!main) return;
    const cleanups: (() => void)[] = [];

    // 1. Split section headings into words (text stays the same for readers and search).
    main.querySelectorAll<HTMLElement>("h2.h2:not([data-split])").forEach((h) => {
      if (h.children.length) return; // leave headings with inline markup alone
      const words = (h.textContent || "").trim().split(/\s+/);
      h.dataset.split = "1"; h.classList.add("fx-split"); h.setAttribute("aria-label", h.textContent || "");
      h.innerHTML = words.map((w, i) => `<span class="fx-word" aria-hidden="true" style="--w:${i}">${w.replace(/</g, "&lt;")}</span>`).join(" ");
    });

    if (!fine) return;

    // 2. Tilt photo cards: rounded, clipped boxes that hold an image and sit in a group.
    main.querySelectorAll<HTMLElement>(".group.overflow-hidden, li.group > a.overflow-hidden").forEach((el) => {
      if (!el.querySelector("img") || el.closest("[data-no-tilt]")) return;
      el.classList.add("fx-tilt");
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`); el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`); };
      const leave = () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
      el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
      cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
    });

    // 3. Pointer light on dark sections.
    main.querySelectorAll<HTMLElement>("section.bg-navy-900, section[class*='bg-[#0e0d10]']").forEach((el) => {
      el.classList.add("fx-spot");
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`); };
      el.addEventListener("pointermove", move);
      cleanups.push(() => el.removeEventListener("pointermove", move));
    });

    return () => cleanups.forEach((f) => f());
  }, [path]);

  return <div className="scroll-progress" aria-hidden />;
}
