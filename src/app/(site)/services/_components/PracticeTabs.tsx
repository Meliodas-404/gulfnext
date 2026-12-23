"use client";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { practices } from "@/lib/site";
import { arDesc, localeFromPath, tr } from "@/lib/i18n";
import { practiceIcons } from "./practiceIcons";

const meta: Record<string, { desc: string }> = {
  software: { desc: "Web, mobile and enterprise systems" },
  ai: { desc: "Arabic AI agents and automation" },
  cloud: { desc: "Hosting in UAE and KSA regions" },
  security: { desc: "Testing, monitoring, compliance" },
  teams: { desc: "Engineers, PMs, UI/UX and data" },
};
const tabs = practices.map((p) => ({ id: p.id, label: p.short, name: p.name, Icon: practiceIcons[p.id], ...meta[p.id] }));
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

/** Practice index under the hero: each tab scrolls to that practice's card. */
export function PracticeTabs() {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const list = ar ? tabsAr : tabs;
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => { e.preventDefault(); scrollToId(id); };

  return (
    <>
      {/* Practice index: a full width band under the hero. Equal columns, no overlap with content. */}
      <nav id="practice-band" aria-label={ar ? "الممارسات" : "Practices"} className="border-b border-line bg-surface">
        <ul className="container-x flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
          {list.map((t, i) => (
            <li key={t.id} className={clsx("w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-auto", i > 0 && (ar ? "border-s border-line" : "border-l border-line"))}>
              <a href={`#${t.id}`} onClick={(e) => go(e, t.id)}
                className="group relative flex h-full items-center gap-4 px-5 py-6 transition-colors hover:bg-surface-2 lg:px-6">
                <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
                <span className="flex size-12 shrink-0 items-center justify-center rounded-sm border border-line text-accent transition-[transform,border-color] duration-300 group-hover:-translate-y-0.5 group-hover:border-accent">
                  <t.Icon aria-hidden className="icon-draw size-6" strokeWidth={1.5} />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-display text-[15px] leading-5 font-semibold text-fg">{t.name}</span>
                  <span className="text-[13px] leading-5 text-muted">{t.desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
