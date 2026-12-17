"use client";
import { useReducedMotion } from "motion/react";

/** Scrolling technology ticker. Static list when the visitor prefers reduced motion. */
export function TechMarquee({ items, label = "Joya technology", sep = "›" }: { items: string[]; label?: string; sep?: string }) {
  const reduce = useReducedMotion();
  const list = reduce ? items : [...items, ...items, ...items, ...items];
  return (
    <div className={reduce ? "overflow-hidden border-b border-line py-[30px]" : "marquee overflow-hidden border-b border-line py-[30px]"} aria-label={label}>
      <ul className={reduce ? "container-x flex flex-wrap items-center gap-x-8 gap-y-3" : "marquee-track flex items-center gap-8"}>
        {list.map((t, i) => (
          <li key={i} aria-hidden={i >= items.length || undefined} className="flex items-center gap-8 font-mono text-xs tracking-[0.16em] whitespace-nowrap text-muted">
            {t}<span aria-hidden className="text-lg text-primary">{sep}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
