"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";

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
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-11 w-full items-center justify-between gap-6 py-[26px] text-left font-display text-[17px] leading-6 font-bold text-fg transition-colors hover:text-accent md:text-[19px]"
              >
                <span>{it.q}</span>
                {isOpen ? <Minus aria-hidden className="size-[18px] shrink-0 text-accent" /> : <Plus aria-hidden className="size-[18px] shrink-0 text-muted" />}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-btn`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="-mt-3 pb-[26px] text-[15px] leading-6 text-muted">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
