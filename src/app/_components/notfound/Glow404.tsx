"use client";
import { useEffect, useRef } from "react";

/** Big 404 whose light follows the pointer through --gx / --gy. */
export function Glow404() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <p
      ref={ref}
      aria-hidden
      className="relative select-none bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,45%),#9fdcd6_0%,#2FB7AE_18%,#0B7A75_45%,color-mix(in_oklab,var(--primary-strong)_25%,var(--bg))_80%)] bg-clip-text font-display text-[clamp(140px,22vw,250px)] font-extrabold leading-none tracking-[-0.06em] text-transparent drop-shadow-[0_0_40px_rgba(47,183,174,0.25)]"
    >
      404
    </p>
  );
}
