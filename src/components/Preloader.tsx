"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Chevron draws itself, a counter runs to 100, then the curtain lifts. Once per session. */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("gn-loaded") === "1"; } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShow(false); return; }
    window.__lenis?.stop();
    const start = performance.now();
    let raf = 0;
    const loop = (t: number) => {
      const p = Math.min(1, (t - start) / 1300);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(loop);
      else setTimeout(() => {
        setShow(false);
        window.__lenis?.start();
        try { sessionStorage.setItem("gn-loaded", "1"); } catch {}
      }, 250);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05070D]"
          aria-hidden
        >
          <div className="flex flex-col items-center gap-8">
            <svg viewBox="-4 -4 103 142" className="h-28 w-20">
              <motion.path
                d="M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z"
                fill="#45B1E5" stroke="#45B1E5" strokeWidth="2"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ pathLength: { duration: 1, ease: "easeInOut" }, fillOpacity: { delay: 0.9, duration: 0.4 } }}
              />
            </svg>
            <div className="flex items-center gap-4 font-mono text-xs tracking-[0.16em] text-[#94A3B8]">
              <span>GULFNEXT DIGITAL</span>
              <span className="tabular-nums text-[#45B1E5]">{String(n).padStart(3, "0")}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
