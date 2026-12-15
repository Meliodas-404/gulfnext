"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const CHEV = "M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z";
const ARMS = [0, 45, 90, 135, 180, 225, 270, 315];
const CITIES = ["DUBAI · 25.20°N", "RIYADH · 24.71°N", "DOHA · 25.28°N", "GCC · READY"];
const WORD = "GulfNext";
const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Loading sequence (once per session, about 2.6s):
 * blueprint grid draws in → eight chevrons assemble the Arabic rosette → rosette turns →
 * chevrons converge into the GulfNext mark → wordmark types in → chevron shaped curtain exit.
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState<"rosette" | "mark">("rosette");
  const [n, setN] = useState(0);
  const [city, setCity] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("gn-loaded") === "1"; } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShow(false); return; }
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const start = performance.now();
    const TOTAL = 2400;
    let raf = 0;
    const loop = (t: number) => {
      const p = Math.min(1, (t - start) / TOTAL);
      setN(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      setCity(Math.min(CITIES.length - 1, Math.floor(p * CITIES.length)));
      if (p < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const t1 = setTimeout(() => setPhase("mark"), 1250);
    const t2 = setTimeout(() => {
      setShow(false);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      try { sessionStorage.setItem("gn-loaded", "1"); } catch {}
    }, TOTAL + 250);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); document.documentElement.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          aria-hidden
          className="fixed inset-0 z-[100] overflow-hidden bg-[#05070D]"
          initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)" }}
          exit={{
            clipPath: "polygon(100% 0%, 100% 0%, 100% 50%, 100% 100%, 100% 100%, 135% 50%)",
            transition: { duration: 0.9, ease },
          }}
        >
          {/* Blueprint grid */}
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            {Array.from({ length: 13 }).map((_, i) => (
              <motion.line key={`v${i}`} x1={`${(i + 1) * 7.14}%`} x2={`${(i + 1) * 7.14}%`} y1="0%" y2="100%"
                stroke="#45B1E5" strokeOpacity="0.07" strokeWidth="1"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: i * 0.025, ease: "easeOut" }} />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <motion.line key={`h${i}`} y1={`${(i + 1) * 12.5}%`} y2={`${(i + 1) * 12.5}%`} x1="0%" x2="100%"
                stroke="#45B1E5" strokeOpacity="0.07" strokeWidth="1"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.03, ease: "easeOut" }} />
            ))}
          </svg>

          {/* Glow */}
          <motion.div className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(69,177,229,0.22)_0%,transparent_65%)]"
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: "easeOut" }} />

          {/* Rosette → mark */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-5">
              <motion.svg viewBox="-200 -200 400 400" className="size-[220px] overflow-visible md:size-[280px]"
                animate={phase === "rosette" ? { rotate: 45, width: 280, height: 280 } : { rotate: 0, width: 92, height: 92 }}
                initial={{ rotate: -45 }}
                transition={{ duration: phase === "rosette" ? 1.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}>
                <motion.circle r="150" fill="none" stroke="#45B1E5" strokeWidth="1.5"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={phase === "rosette" ? { pathLength: 1, opacity: 0.4 } : { pathLength: 1, opacity: 0 }}
                  transition={{ duration: 1, ease: "easeInOut" }} />
                {ARMS.map((a, i) => {
                  const keep = a === 270; // the arm that becomes the logo mark (rotated to point right)
                  return (
                    <motion.g key={a}
                      initial={{ rotate: a, opacity: 0, scale: 2.4 }}
                      animate={phase === "rosette"
                        ? { rotate: a, opacity: 1, scale: 1 }
                        : { rotate: keep ? 360 : a, opacity: keep ? 1 : 0, scale: keep ? 2.6 : 0.2 }}
                      transition={{ duration: phase === "rosette" ? 0.7 : 0.6, delay: phase === "rosette" ? 0.15 + i * 0.06 : keep ? 0 : i * 0.02, ease: [0.16, 1, 0.3, 1] }}>
                      <g transform={keep && phase === "mark" ? "scale(0.42) translate(-47 -67)" : "translate(0 -95) rotate(-90) scale(0.42) translate(-47 -67)"}>
                        <path d={CHEV} fill={phase === "mark" ? "#45B1E5" : "none"} stroke="#45B1E5" strokeWidth={phase === "mark" ? 0 : 5} />
                      </g>
                    </motion.g>
                  );
                })}
                <motion.g animate={{ opacity: phase === "rosette" ? 1 : 0 }} transition={{ duration: 0.3 }}>
                  <rect x="-27" y="-27" width="54" height="54" fill="none" stroke="#45B1E5" strokeWidth="2" transform="rotate(45)" />
                  <rect x="-27" y="-27" width="54" height="54" fill="none" stroke="#45B1E5" strokeWidth="2" />
                </motion.g>
              </motion.svg>

              <AnimatePresence>
                {phase === "mark" && (
                  <motion.span className="flex font-display text-[44px] font-extrabold tracking-[-0.03em] text-white md:text-[64px]"
                    initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.25 } } }}>
                    {WORD.split("").map((ch, i) => (
                      <span key={i} className="inline-block overflow-hidden">
                        <motion.span className={`inline-block ${ch === "G" || ch === "N" ? "text-[#45B1E5]" : ""}`}
                          variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}>
                          {ch}
                        </motion.span>
                      </span>
                    ))}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer HUD */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-6 font-mono text-[11px] tracking-[0.16em] text-[#94A3B8] md:px-10 md:pb-10">
            <span className="relative h-4 overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.span key={city} className="block" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.3 }}>
                  {CITIES[city]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="hidden md:block">ENGINEERING WHAT&apos;S NEXT</span>
            <span className="tabular-nums text-[#45B1E5]">{String(n).padStart(3, "0")}</span>
          </div>
          <motion.div className="absolute bottom-0 left-0 h-px bg-[#45B1E5]" initial={{ width: "0%" }} animate={{ width: `${n}%` }} transition={{ duration: 0.1 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
