"use client";
import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

export function CheckMark() {
  const reduce = useReducedMotion();
  const ar = localeFromPath(usePathname() || "/") === "ar";
  return (
    <motion.div
      initial={reduce ? false : { scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
      className="relative flex size-[88px] items-center justify-center rounded-sm bg-primary"
    >
      <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
        <motion.path
          d="M20 6L9 17l-5-5" fill="none" stroke="var(--navy-900)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 }}
        />
      </svg>
      <span className="sr-only">{ar ? "تم بنجاح" : "Success"}</span>
    </motion.div>
  );
}
