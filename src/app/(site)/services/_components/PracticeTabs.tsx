"use client";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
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
 * 2. On wide screens, a slim vertical index lives in the left gutter while the practices are on screen.
 */
export function PracticeTabs() {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const list = ar ? tabsAr : tabs;
  const [active, setActive] = useState<string>(tabs[0].id);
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
      {/* Practice index: a full width band under the hero. Equal columns, no overlap with content. */}
      <nav aria-label={ar ? "الممارسات" : "Practices"} className="border-b border-line bg-surface">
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

      <nav
        aria-label={ar ? "تقدم الممارسات" : "Practice progress"}
        className={clsx(
          ar ? "fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 transition-opacity duration-500 min-[1720px]:block" : "fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 transition-opacity duration-500 min-[1720px]:block",
          inView ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className={ar ? "relative flex flex-col gap-6 pr-4" : "relative flex flex-col gap-6 pl-4"}>
          <span aria-hidden className={ar ? "absolute top-0 bottom-0 right-0 w-px bg-line" : "absolute top-0 bottom-0 left-0 w-px bg-line"} />
          <span aria-hidden className={ar ? "absolute top-0 right-0 w-px origin-top bg-primary transition-transform duration-200" : "absolute top-0 left-0 w-px origin-top bg-primary transition-transform duration-200"} style={{ height: "100%", transform: `scaleY(${progress})` }} />
          {list.map((t) => {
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
