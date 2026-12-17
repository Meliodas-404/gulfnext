"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Logo } from "./brand";
import { Socials } from "./Socials";
import { footerCols, site } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  const word = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = word.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <>
      {/* Slim partner banner above the footer (the full story lives on /partners) */}
      {pathname !== "/partners" && (
        <aside aria-label="Partner programme" className="border-t border-line bg-sand-100">
          <div className="container-x flex flex-col items-start justify-between gap-3 py-5 sm:flex-row sm:items-center">
            <p className="text-[15px] text-body">Resell or integrate our platforms in the GCC? <span className="text-muted">Join the partner programme.</span></p>
            <Link href="/partners" className="text-sm font-semibold text-accent underline underline-offset-4 hover:text-primary-strong">Become a partner →</Link>
          </div>
        </aside>
      )}

      <footer
        className="relative overflow-hidden bg-navy-900 bg-cover bg-[center_70%] text-white"
        style={{ backgroundImage: "linear-gradient(180deg, var(--navy-900) 0%, color-mix(in oklab, var(--navy-900) 92%, transparent) 35%, color-mix(in oklab, var(--navy-900) 55%, transparent) 70%, color-mix(in oklab, var(--navy-900) 85%, transparent) 100%), url(/img/footer-desert.webp)" }}
      >
        <div className="container-x flex flex-col gap-14 pt-[80px] pb-10">
          <div className="flex flex-col justify-between gap-12 xl:flex-row">
            <div className="flex max-w-[340px] flex-col gap-5">
              <Logo tone="light" />
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#2FB7AE] uppercase">{site.tagline}</p>
              <p className="text-[15px] leading-6 text-white/75">AI, software, cloud and security for GCC enterprises.</p>
              <div className="flex flex-col gap-1.5 text-sm">
                <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">{site.email}</a>
                <a href={site.phoneHref} className="text-white/85 hover:text-white">{site.phoneLabel}: {site.phone}</a>
              </div>
              <address className="flex flex-col gap-1 text-sm not-italic text-white/70">
                {site.offices.map((o) => <span key={o.city}>{o.line}</span>)}
              </address>
              <Socials tone="dark" />
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 xl:gap-10">
              {footerCols.map((c) => (
                <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">{c.title}</span>
                  {c.links.map(([l, h]) => (
                    <Link key={l} href={h} className="text-sm text-white/85 transition-colors hover:text-[#2FB7AE]">{l}</Link>
                  ))}
                </nav>
              ))}
            </div>
          </div>

          <span ref={word} onPointerMove={onMove} aria-hidden
            className="glow-word block select-none font-display font-extrabold leading-[0.85] tracking-[-0.06em] text-[clamp(44px,11.4vw,168px)] whitespace-nowrap">
            GulfNext Digital
          </span>

          <div className="flex flex-col items-start justify-between gap-5 border-t border-white/15 pt-7 md:flex-row md:items-center">
            <span className="text-[13px] text-white/70">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
            <div className="flex flex-wrap gap-6">
              <button type="button" onClick={() => window.dispatchEvent(new Event("gn:cookies"))} className="text-[13px] text-white/70 hover:text-white">Cookie settings</button>
              <Link href="/sitemap.xml" className="text-[13px] text-white/70 hover:text-white">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
