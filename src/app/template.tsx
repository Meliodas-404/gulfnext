"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const CHEV = "M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z";
const ease = [0.76, 0, 0.24, 1] as const;
const out = [0.16, 1, 0.3, 1] as const;
const TOTAL = 1.15;

const labels: Record<string, string> = {
  "": "Home", services: "Services", industries: "Industries", about: "About", contact: "Contact",
  partners: "Partner programme", platforms: "Platforms", joya: "Joya", "business-brain": "Business Brain",
  beto: "Beto", "case-studies": "Case studies", insights: "Insights", careers: "Careers", legal: "Legal",
  "thank-you": "Thank you", ar: "العربية",
};
function pageLabel(path: string) {
  const parts = path.split("/").filter(Boolean);
  const last = parts[parts.length - 1] ?? "";
  return labels[last] ?? labels[parts[0] ?? ""] ?? last.replace(/-/g, " ");
}

/**
 * Premium page transition built on the GulfNext lockup:
 * ink panel → chevron traces and fills with a light sweep → "GulfNext" rises letter by letter,
 * "Digital" slides in → accent line with the page name → chevron shaped wipe off → page settles in.
 */
// The preloader covers the first load; the logo transition only plays on client navigations.
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const path = usePathname();
  const [skip] = useState(() => {
    if (typeof window === "undefined") return true; // server render always matches the client's first load
    const s = firstLoad; firstLoad = false; return s;
  });
  if (reduce || skip) return <>{children}</>;

  const word = "GulfNext".split("");

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[98] flex items-center justify-center overflow-hidden bg-[#05070D]"
        initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)" }}
        animate={{
          clipPath: [
            "polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)",
            "polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)",
            "polygon(100% 0%, 100% 0%, 100% 50%, 100% 100%, 100% 100%, 135% 50%)",
          ],
        }}
        transition={{ duration: TOTAL, times: [0, 0.68, 1], ease }}
      >
        {/* glow */}
        <motion.div
          className="absolute size-[640px] rounded-full bg-[radial-gradient(circle,rgba(69,177,229,0.20)_0%,transparent_62%)]"
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: out }}
        />

        <div className="relative flex flex-col items-center gap-7">
          {/* Lockup */}
          <div className="flex items-center gap-[0.32em] font-display text-[44px] leading-none font-extrabold tracking-[-0.035em] text-white md:text-[64px]">
            <svg viewBox="-3 -3 101 140" className="h-[1.62em] w-auto overflow-visible">
              <defs>
                <linearGradient id="tr-shine" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#45B1E5" />
                  <stop offset="0.45" stopColor="#45B1E5" />
                  <stop offset="0.5" stopColor="#E6F6FF" />
                  <stop offset="0.55" stopColor="#45B1E5" />
                  <stop offset="1" stopColor="#45B1E5" />
                </linearGradient>
                <clipPath id="tr-clip"><path d={CHEV} /></clipPath>
              </defs>
              <motion.path d={CHEV} fill="none" stroke="#45B1E5" strokeWidth="2.5" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, ease: "easeInOut" }} />
              <motion.path d={CHEV} fill="#45B1E5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32, duration: 0.25 }} />
              <g clipPath="url(#tr-clip)">
                <motion.rect y="-10" width="200" height="160" fill="url(#tr-shine)" style={{ mixBlendMode: "screen" }}
                  initial={{ x: -200 }} animate={{ x: 100 }} transition={{ delay: 0.45, duration: 0.5, ease: "easeInOut" }} />
              </g>
            </svg>
            <span className="flex flex-col items-end">
              <span className="flex">
                {word.map((ch, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
                    <motion.span
                      className={`inline-block ${ch === "G" || ch === "N" ? "text-[#45B1E5]" : ""}`}
                      initial={{ y: "110%" }} animate={{ y: 0 }}
                      transition={{ delay: 0.2 + i * 0.035, duration: 0.55, ease: out }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="overflow-hidden">
                <motion.span className="inline-block text-[0.52em] tracking-[-0.02em]"
                  initial={{ x: "-40%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 0.5, ease: out }}>
                  Digital
                </motion.span>
              </span>
            </span>
          </div>

          {/* Accent line + page name */}
          <div className="flex w-[260px] flex-col items-center gap-3 md:w-[340px]">
            <motion.span className="h-px w-full origin-left bg-[#45B1E5]"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.35, duration: 0.5, ease: out }} />
            <span className="overflow-hidden">
              <motion.span className="block font-mono text-[11px] tracking-[0.2em] text-[#94A3B8] uppercase"
                initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.5, duration: 0.4, ease: out }}>
                {pageLabel(path)}
              </motion.span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Page settles in as the panel wipes away (opacity only: a transform here would break position:fixed children) */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: TOTAL * 0.65, duration: 0.6, ease: out }}>
        {children}
      </motion.div>
    </>
  );
}
