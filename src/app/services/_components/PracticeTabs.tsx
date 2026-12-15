"use client";
import clsx from "clsx";
import { useEffect, useState } from "react";

const tabs = [
  { id: "software", label: "01 Software" },
  { id: "ai", label: "02 AI & automation" },
  { id: "cloud", label: "03 Cloud" },
  { id: "security", label: "04 Cybersecurity" },
];

/** Sticky practice tab bar: smooth scrolls to anchors and highlights the practice in view. */
export function PracticeTabs() {
  const [active, setActive] = useState("software");

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const y = el.getBoundingClientRect().top + window.scrollY - 150;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav aria-label="Practices" className="pointer-events-none sticky top-[84px] z-30 -mt-[106px] mb-[50px] md:top-[100px]">
      <div className="container-x">
        <ul className="pointer-events-auto flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-sm border border-white/12 bg-[#05070db3] p-1 backdrop-blur-md lg:ml-[52px]">
          {tabs.map((t) => (
            <li key={t.id} className="shrink-0">
              <a
                href={`#${t.id}`}
                onClick={(e) => go(e, t.id)}
                aria-current={active === t.id ? "true" : undefined}
                className={clsx(
                  "flex min-h-11 items-center rounded-sm px-[18px] py-3 font-sans text-sm whitespace-nowrap transition-colors duration-300",
                  active === t.id ? "bg-primary font-semibold text-ink" : "text-[#e2e8f0] hover:bg-white/10 hover:text-white",
                )}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
