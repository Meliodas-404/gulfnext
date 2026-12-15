"use client";
import Link from "next/link";
import { useRef } from "react";
import { Logo } from "./brand";
import { footerCols, site } from "@/lib/site";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" },
  { label: "X", href: "https://x.com", path: "M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4zm-1.2 18h1.9L7.1 3.9H5.1z" },
  { label: "YouTube", href: "https://www.youtube.com", path: "M23 7s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.3-1C16.6 3.5 12 3.5 12 3.5s-4.6 0-7.8.2c-.5.1-1.5.1-2.3 1C1.2 5.4 1 7 1 7s-.2 1.9-.2 3.8v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.2 7.6.2s4.6 0 7.8-.2c.5-.1 1.5-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.7 14.6V8.3l6.1 3.2z" },
];

export function Footer() {
  const word = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = word.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <footer
      className="relative overflow-hidden border-t border-line bg-bg bg-cover bg-[center_70%]"
      style={{ backgroundImage: "linear-gradient(180deg, var(--bg) 0%, color-mix(in oklab, var(--bg) var(--desert-top), transparent) 30%, color-mix(in oklab, var(--bg) var(--desert-mid), transparent) 65%, color-mix(in oklab, var(--bg) var(--desert-low), transparent) 100%), url(/img/footer-desert.webp)" }}
    >
      <div className="container-x flex flex-col gap-16 pt-[88px] pb-10">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="flex max-w-[360px] flex-col gap-6">
            <Logo full />
            <p className="text-[15px] leading-6 text-muted">Engineering what&apos;s next for GCC enterprises.</p>
            <form className="flex flex-col gap-2.5" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter">
              <label htmlFor="nl" className="font-mono text-[11px] tracking-[0.14em] text-subtle">GULF TECH BRIEFING · MONTHLY</label>
              <div className="flex">
                <input id="nl" type="email" required placeholder="Work email" autoComplete="email"
                  className="min-w-0 flex-1 rounded-l-sm border border-r-0 border-line-strong bg-surface px-3.5 py-3 text-sm text-fg placeholder:text-subtle focus:border-primary focus:outline-none" />
                <button className="rounded-r-sm bg-primary px-[18px] text-sm font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">Subscribe</button>
              </div>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:flex lg:gap-10">
            {footerCols.map((c) => (
              <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3.5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">{c.title}</span>
                {c.links.map(([l, h]) => (
                  <Link key={l} href={h} className="text-sm text-body transition-colors hover:text-accent">{l}</Link>
                ))}
              </nav>
            ))}
            <div className="flex flex-col gap-3.5">
              <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">CONTACT</span>
              <span className="text-sm text-body">Dubai · UAE</span>
              <span className="text-sm text-body">Riyadh · KSA</span>
              <a href={`tel:${site.phoneUae.replace(/\s/g, "")}`} className="text-sm text-body hover:text-accent">{site.phoneUae}</a>
              <a href={`mailto:${site.email}`} className="text-sm text-accent hover:underline">{site.email}</a>
              <a href={site.whatsapp} target="_blank" rel="noopener" className="text-sm text-accent hover:underline">WhatsApp us ↗</a>
            </div>
          </div>
        </div>

        <span
          ref={word} onPointerMove={onMove} aria-hidden
          className="glow-word block select-none font-display font-extrabold leading-[0.85] tracking-[-0.06em] text-[clamp(72px,19.5vw,284px)]"
        >
          GulfNext
        </span>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-7 md:flex-row md:items-center">
          <span className="text-[13px] text-subtle">© {new Date().getFullYear()} GulfNext Digital. All rights reserved.</span>
          <div className="flex flex-wrap gap-6">
            <Link href="/legal" className="text-[13px] text-muted hover:text-fg">Privacy</Link>
            <Link href="/legal#terms" className="text-[13px] text-muted hover:text-fg">Terms</Link>
            <button onClick={() => window.dispatchEvent(new Event("gn:cookies"))} className="text-[13px] text-muted hover:text-fg">Cookies</button>
            <Link href="/sitemap.xml" className="text-[13px] text-muted hover:text-fg">Sitemap</Link>
            <Link href="/ar" lang="ar" className="font-arabic text-[13px] text-muted hover:text-fg">العربية</Link>
          </div>
          <div className="flex gap-2.5">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}
                className="flex size-9 items-center justify-center rounded-sm border border-line-strong text-body transition-colors hover:border-primary hover:text-accent">
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
