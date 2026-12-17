"use client";
import clsx from "clsx";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

export type TocItem = { id: string; label: string };

/** Sticky table of contents: highlights the section in view and smooth scrolls (Lenis when available). */
export function Toc({ items, title, children, className }: { items: TocItem[]; title: string; children?: ReactNode; className?: string }) {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  const go = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -120 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav aria-label={title} className={clsx("sticky top-28 flex flex-col gap-1.5", className)}>
      <span className="pb-2.5 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">{title}</span>
      <ul className="flex flex-col gap-1.5">
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                onClick={(e) => go(e, it.id)}
                aria-current={on ? "location" : undefined}
                className={clsx(
                  ar ? "block border-s-2 py-2 ps-3 text-sm transition-colors duration-300" : "block border-l-2 py-2 pl-3 text-sm transition-colors duration-300",
                  on ? "border-primary font-semibold text-accent" : "border-transparent text-muted hover:text-fg",
                )}
              >
                {it.label}
              </a>
            </li>
          );
        })}
      </ul>
      {children}
    </nav>
  );
}
