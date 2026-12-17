"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

/**
 * FAQ accordion. Every answer is always in the HTML (collapsed with CSS), so search engines,
 * answer engines and reviewers see all of them, not just the one that is open.
 */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="flex-1 border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `faq-${i}`;
        return (
          <li key={it.q} data-reveal className="border-b border-line">
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`${id}-panel`} id={`${id}-btn`} onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-11 w-full items-center justify-between gap-6 py-[24px] text-left font-display text-[17px] leading-6 font-semibold text-fg transition-colors hover:text-accent md:text-[19px]">
                <span>{it.q}</span>
                {isOpen ? <Minus aria-hidden className="size-[18px] shrink-0 text-accent" /> : <Plus aria-hidden className="size-[18px] shrink-0 text-muted" />}
              </button>
            </h3>
            <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="-mt-2 pb-[24px] text-[15px] leading-6 text-muted">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
