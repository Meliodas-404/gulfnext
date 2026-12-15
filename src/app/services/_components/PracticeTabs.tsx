"use client";
import clsx from "clsx";
import { useEffect, useState } from "react";

const tabs = [
  { id: "software", n: "01", label: "Software" },
  { id: "ai", n: "02", label: "AI & automation" },
  { id: "cloud", n: "03", label: "Cloud" },
  { id: "security", n: "04", label: "Cybersecurity" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 120;
  const lenis = window.__lenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
}

/**
 * Practice navigation.
 * 1. The tab bar sits in the hero exactly as in the design (not sticky, never covers content).
 * 2. On desktop, a slim vertical index lives in the empty left gutter while the practices are
 *    on screen: numbers with a progress line, the active label slides out next to its number.
 */
export function PracticeTabs() {
  const [active, setActive] = useState("software");
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));

    const onScroll = () => {
      if (!els.length) return;
      const first = els[0].getBoundingClientRect().top;
      const last = els[els.length - 1].getBoundingClientRect().bottom;
      const vh = window.innerHeight;
      setInView(first < vh * 0.5 && last > vh * 0.5);
      setProgress(Math.min(1, Math.max(0, (vh * 0.5 - first) / (last - first))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => { e.preventDefault(); scrollToId(id); setActive(id); };

  return (
    <>
      {/* Hero tab bar (static) */}
      <nav aria-label="Practices" className="relative z-10 -mt-[106px] mb-[50px]">
        <div className="container-x">
          <ul className="flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-sm border border-white/12 bg-[#05070db3] p-1 backdrop-blur-md lg:ml-[52px]">
            {tabs.map((t, i) => (
              <li key={t.id} className="shrink-0">
                <a
                  href={`#${t.id}`}
                  onClick={(e) => go(e, t.id)}
                  className={clsx(
                    "flex min-h-11 items-center rounded-sm px-[18px] py-3 font-sans text-sm whitespace-nowrap transition-colors duration-300",
                    i === 0 ? "bg-primary font-semibold text-on-primary" : "text-[#e2e8f0] hover:bg-white/10 hover:text-white",
                  )}
                >
                  {t.n} {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Desktop side index in the left gutter */}
      <nav
        aria-label="Practice progress"
        className={clsx(
          "fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 transition-opacity duration-500 min-[1720px]:block",
          inView ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="relative flex flex-col gap-6 pl-4">
          <span aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-line" />
          <span aria-hidden className="absolute top-0 left-0 w-px origin-top bg-primary transition-transform duration-200" style={{ height: "100%", transform: `scaleY(${progress})` }} />
          {tabs.map((t) => {
            const on = active === t.id;
            return (
              <a key={t.id} href={`#${t.id}`} onClick={(e) => go(e, t.id)} aria-current={on ? "true" : undefined}
                className="group flex items-center gap-3">
                <span className={clsx("font-mono text-xs tracking-[0.14em] transition-colors", on ? "text-accent" : "text-subtle group-hover:text-fg")}>{t.n}</span>
                <span className={clsx(
                  "overflow-hidden font-sans text-xs whitespace-nowrap text-fg transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                  on ? "max-w-[140px] opacity-100" : "max-w-0 opacity-0 group-hover:max-w-[140px] group-hover:opacity-70",
                )}>{t.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
