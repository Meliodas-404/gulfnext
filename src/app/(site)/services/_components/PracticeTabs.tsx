"use client";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { practices } from "@/lib/site";
import { arDesc, localeFromPath, tr } from "@/lib/i18n";

const meta: Record<string, { desc: string; img: string }> = {
  software: { desc: "Web, mobile and enterprise systems", img: "/img/svc-code.webp" },
  ai: { desc: "Arabic AI agents and automation", img: "/img/svc-ai-chip.webp" },
  cloud: { desc: "Hosting in UAE and KSA regions", img: "/img/svc-cloud.webp" },
  security: { desc: "Testing, monitoring, compliance", img: "/img/svc-shield.webp" },
  teams: { desc: "Engineers, PMs, UI/UX and data", img: "/img/svc-teams-glass.webp" },
};
const tabs = practices.map((p, i) => ({ id: p.id, n: `0${i + 1}`, label: p.short, name: p.name, ...meta[p.id] }));
const tabsAr = tabs.map((t) => ({ ...t, label: tr(t.id, "ar"), name: tr(t.id, "ar"), desc: arDesc[t.id] ?? t.desc }));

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
 * 1. The tab bar sits in the hero (not sticky, never covers content); each tab opens its own anchor section.
 * 2. Once that band scrolls away, a compact dock sticks to the bottom of the screen with the active practice
 *    highlighted, and slides away after the last practice.
 */
export function PracticeTabs() {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const list = ar ? tabsAr : tabs;
  const [active, setActive] = useState<string>(tabs[0].id);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const dock = useRef<HTMLUListElement>(null);
  // Keep the active practice visible in the dock on narrow screens.
  useEffect(() => {
    const ul = dock.current; const el = ul?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!ul || !el) return;
    // scrollIntoView handles both directions (LTR and RTL); the dock is fixed, so the page does not move.
    if (ul.scrollWidth > ul.clientWidth) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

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
      const band = document.getElementById("practice-band")?.getBoundingClientRect().bottom ?? first;
      setInView(band < 0 && last > vh * 0.55);
      setProgress(Math.min(1, Math.max(0, (vh * 0.5 - first) / (last - first))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => { e.preventDefault(); scrollToId(id); setActive(id); };

  return (
    <>
      {/* Practice index: a full width band under the hero. Equal columns, no overlap with content. */}
      <nav id="practice-band" aria-label={ar ? "الممارسات" : "Practices"} className="border-b border-line bg-surface">
        <ul className="container-x flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
          {list.map((t, i) => (
            <li key={t.id} className={clsx("w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-auto", i > 0 && (ar ? "border-s border-line" : "border-l border-line"))}>
              <a href={`#${t.id}`} onClick={(e) => go(e, t.id)}
                className="group relative flex h-full items-center gap-4 px-5 py-6 transition-colors hover:bg-sand-100 lg:px-6">
                <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
                <span className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-navy-900">
                  <Image src={t.img} alt="" fill sizes="56px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{t.n}</span>
                  <span className="font-display text-[15px] leading-5 font-semibold text-fg">{t.name}</span>
                  <span className="text-[13px] leading-5 text-muted">{t.desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sticky practice dock: appears once the band above scrolls away, hides after the last practice. */}
      <nav aria-label={ar ? "التنقل بين الممارسات" : "Practice navigation"} aria-hidden={!inView}
        className={clsx(
          "fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:bottom-5",
          inView ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0",
        )}>
        <div className="relative max-w-full overflow-hidden rounded-sm border border-line bg-[var(--glass)] shadow-[0_16px_40px_rgba(11,31,58,0.18)] backdrop-blur-xl backdrop-saturate-150">
          <ul ref={dock} className="flex snap-x overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {list.map((t) => {
              const on = active === t.id;
              return (
                <li key={t.id} data-id={t.id} className="shrink-0 snap-start">
                  <a href={`#${t.id}`} onClick={(e) => go(e, t.id)} tabIndex={inView ? 0 : -1} aria-current={on ? "true" : undefined}
                    className={clsx("relative flex items-center gap-2.5 px-3 py-2.5 transition-colors md:px-4", on ? "text-fg" : "text-muted hover:text-fg")}>
                    <span className={clsx("relative size-8 shrink-0 overflow-hidden rounded-sm bg-navy-900 ring-1", on ? "ring-accent" : "ring-transparent")}>
                      <Image src={t.img} alt="" fill sizes="32px" className="object-cover" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className={clsx("font-mono text-[10px]", on ? "text-accent" : "text-subtle")}>{t.n}</span>
                      <span className={clsx("whitespace-nowrap text-[13px]", on ? "font-semibold" : "font-medium")}>{t.label}</span>
                    </span>
                    <span aria-hidden className={clsx("absolute inset-x-3 bottom-0 h-[2px] bg-accent transition-transform duration-300", on ? "scale-x-100" : "scale-x-0")} />
                  </a>
                </li>
              );
            })}
          </ul>
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line">
            <span className={clsx("block h-px bg-accent", ar ? "origin-right" : "origin-left")} style={{ transform: `scaleX(${progress})` }} />
          </span>
        </div>
      </nav>
    </>
  );
}
