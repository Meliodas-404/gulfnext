"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Custom cursor (desktop, fine pointer only): an accent dot that eases after the
 * pointer, grows into a ring over links and buttons, and shows a label over
 * elements with data-cursor="View" (or any text).
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches);
  }, []);

  useEffect(() => {
    const el = dot.current;
    if (!enabled || !el) return;
    document.documentElement.classList.add("has-cursor");
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const interactive = t.closest("a, button, [role='tab'], [role='radio'], input, select, textarea, label");
      if (labelled) { setLabel(labelled.dataset.cursor || "View"); el.dataset.state = "label"; }
      else if (interactive) { setLabel(""); el.dataset.state = "hover"; }
      else { setLabel(""); el.dataset.state = ""; }
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={dot} aria-hidden className="cursor-dot pointer-events-none fixed top-0 left-0 z-[95]">
      <span className="cursor-label">{label}</span>
    </div>
  );
}
