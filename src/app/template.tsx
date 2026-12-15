"use client";
import { motion, useReducedMotion } from "motion/react";
import { Chevron } from "@/components/brand";

/** Page transition: a navy curtain with the chevron sweeps up as each new page arrives. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
          className="pointer-events-none fixed inset-0 z-[98] flex items-center justify-center bg-[#061A3A]"
        >
          <motion.span initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.4 }}>
            <Chevron className="h-16 w-12 text-primary" />
          </motion.span>
        </motion.div>
      )}
      {children}
    </>
  );
}
