"use client";
import { useId, useState } from "react";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  const ar = localeFromPath(usePathname() || "/") === "ar";
  return (
    <ul className="border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} data-reveal className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${base}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={ar ? "group flex min-h-11 w-full items-center justify-between gap-6 py-[26px] text-start font-sans text-lg font-semibold text-fg" : "group flex min-h-11 w-full items-center justify-between gap-6 py-[26px] text-left font-sans text-lg font-semibold text-fg"}
              >
                <span className="transition-colors group-hover:text-accent">{it.q}</span>
                <Plus aria-hidden className={clsx("size-[18px] shrink-0 text-accent transition-transform duration-300", isOpen && "rotate-45")} />
              </button>
            </h3>
            <div
              id={`${base}-p${i}`}
              role="region"
              aria-labelledby={`${base}-b${i}`}
              className={clsx("grid transition-[grid-template-rows] duration-400 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <p className="pb-[26px] text-base leading-6 text-muted">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
