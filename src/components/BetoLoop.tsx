"use client";
import { useReducedMotion } from "motion/react";
import clsx from "clsx";

/** Beto's looping robot animation (from beto.sh). Reduced motion shows the still poster. */
export function BetoLoop({ className, label }: { className?: string; label?: string }) {
  const reduce = useReducedMotion();
  return (
    <video
      className={clsx("bg-[#262a5a] object-cover", className)}
      poster="/img/beto-loop-poster.webp"
      autoPlay={!reduce} muted loop playsInline preload="metadata"
      aria-label={label} aria-hidden={label ? undefined : true}
    >
      {!reduce && <source src="/video/beto-loop.webm" type="video/webm" />}
      {!reduce && <source src="/video/beto-loop.mp4" type="video/mp4" />}
    </video>
  );
}
