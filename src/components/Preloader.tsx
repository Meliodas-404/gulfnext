"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lockup } from "@/components/brand";

const ease = [0.76, 0, 0.24, 1] as const;
const out = [0.16, 1, 0.3, 1] as const;
const COLS = 7;
/* Gradient "signal" bars: Signal Sky into ink, with a pale highlight edge. */
const BAR = [
  "linear-gradient(180deg,#0B5FB8 0%,#45B1E5 30%,#05070D 62%,#C9E6F7 100%)",
  "linear-gradient(180deg,#45B1E5 0%,#C9E6F7 35%,#1C2433 70%,#05070D 100%)",
  "linear-gradient(180deg,#05070D 0%,#0B5FB8 40%,#45B1E5 70%,#E6F4FC 100%)",
];
// Per column: vertical travel (from above or below), length and offset.
const cols = Array.from({ length: COLS }, (_, i) => ({
  dir: i % 2 ? 1 : -1,
  h: [58, 44, 70, 52, 64, 40, 56][i],
  top: [0, 16, 30, 8, 36, 22, 4][i],
  bar: BAR[i % 3],
  d: [0, 0.08, 0.16, 0.04, 0.12, 0.2, 0.1][i],
}));
const rows = [
  { top: 6, h: 9, l: 30, w: 52, d: 0 },
  { top: 22, h: 8, l: 55, w: 45, d: 0.06 },
  { top: 44, h: 10, l: 0, w: 38, d: 0.1 },
  { top: 58, h: 8, l: 18, w: 46, d: 0.03 },
  { top: 78, h: 9, l: 48, w: 52, d: 0.09 },
];

/**
 * Loading sequence (once per session, about 2.5s), after the "signal, not noise" reference:
 * staggered gradient columns slide through like a signal → they snap to horizontal bands →
 * the noise clears and the white GulfNext lockup holds centre → columns lift away to reveal the page.
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [n, setN] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("gn-loaded") === "1"; } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShow(false); return; }
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const start = performance.now();
    const TOTAL = 2300;
    let raf = 0;
    const loop = (t: number) => {
      const p = Math.min(1, (t - start) / TOTAL);
      setN(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      if (p < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const t1 = setTimeout(() => setPhase(1), 850);
    const t2 = setTimeout(() => setPhase(2), 1450);
    const t3 = setTimeout(() => {
      setShow(false);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      try { sessionStorage.setItem("gn-loaded", "1"); } catch {}
    }, TOTAL + 200);
    return () => { cancelAnimationFrame(raf); [t1, t2, t3].forEach(clearTimeout); document.documentElement.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" aria-hidden className="fixed inset-0 z-[100] overflow-hidden">
          {/* Ink columns: the exit lifts them away in a stagger */}
          <div className="absolute inset-0 flex">
            {cols.map((c, i) => (
              <motion.div key={i} className="relative h-full flex-1 overflow-hidden bg-[#05070D]"
                exit={{ y: c.dir * -100 + "%", transition: { duration: 0.8, ease, delay: c.d * 0.8 } }}>
                {/* Phase 0: vertical signal bar sweeps through the column */}
                <motion.div
                  className="absolute inset-x-0"
                  style={{ top: c.top + "%", height: c.h + "%", backgroundImage: c.bar }}
                  initial={{ y: c.dir * 160 + "%" }}
                  animate={phase === 0 ? { y: ["" + c.dir * 160 + "%", "0%", "" + c.dir * -12 + "%"] } : { scaleY: 0, opacity: 0 }}
                  transition={phase === 0 ? { duration: 0.85, ease: out, delay: c.d, times: [0, 0.7, 1] } : { duration: 0.3, ease }}
                />
              </motion.div>
            ))}
          </div>

          {/* Phase 1: horizontal bands snap across */}
          {rows.map((r, i) => (
            <motion.div key={i} className="absolute"
              style={{ top: r.top + "%", height: r.h + "%", left: r.l + "%", width: r.w + "%", backgroundImage: "linear-gradient(90deg,#05070D 0%,#0B5FB8 25%,#45B1E5 55%,#C9E6F7 100%)" }}
              initial={{ scaleX: 0, originX: i % 2 ? 1 : 0 }}
              animate={phase === 1 ? { scaleX: [0, 1, 1], x: ["0%", "0%", (i % 2 ? -18 : 18) + "%"] } : { scaleX: 0 }}
              exit={{ opacity: 0 }}
              transition={phase === 1 ? { duration: 0.6, ease: out, delay: r.d, times: [0, 0.55, 1] } : { duration: 0.35, ease }}
            />
          ))}

          {/* Phase 2: noise clears, white lockup holds centre */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, filter: "blur(12px)", scale: 0.96 }}
              animate={phase >= 1 ? { opacity: 1, filter: "blur(0px)", scale: 1 } : {}}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
              transition={{ duration: 0.7, ease: out, delay: phase === 1 ? 0.35 : 0 }}
              className="text-white"
            >
              <Lockup mono className="text-[40px] md:text-[60px]" />
            </motion.div>
          </div>

          {/* HUD */}
          <motion.div className="absolute inset-x-5 bottom-5 flex items-end justify-between font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase md:inset-x-8 md:bottom-7"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}>
            <span>Signal, not noise</span>
            <span className="tabular-nums text-white">{String(n).padStart(3, "0")}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
