"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun, ArrowRight, Briefcase, Building2, ChevronDown, Cloud, Code2, ConciergeBell, Handshake, HeartPulse, Home, Info, Landmark, Menu, Newspaper, Phone, ShieldCheck, ShoppingBag, Sparkles, Truck, Users, X, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./brand";
import { Button } from "./ui";
import { companyLinks, mainNav, platforms, practices, sectors, site } from "@/lib/site";

function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const set = (t: "light" | "dark") => {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("gn-theme", t); } catch {}
    setTheme(t);
  };
  return (
    <div role="radiogroup" aria-label="Colour theme" className={clsx("flex gap-0.5 rounded-sm border border-line-strong p-[3px]", className)}>
      {([["light", Sun], ["dark", Moon]] as const).map(([t, Icon]) => (
        <button key={t} type="button" role="radio" aria-checked={theme === t} aria-label={`${t} theme`} onClick={() => set(t)}
          className={clsx("flex size-[30px] items-center justify-center rounded-sm transition-colors", theme === t ? "bg-accent text-white" : "text-muted hover:text-fg")}>
          <Icon className="size-[15px]" aria-hidden />
        </button>
      ))}
    </div>
  );
}

type MenuKey = "services" | "industries" | "platforms" | "company";

/**
 * The Arabic site is not built out yet. Per the change brief, the language switch stays hidden
 * until /ar is a full RTL site. Flip this to true when it ships.
 */
const SHOW_LANGUAGE_SWITCH = true;

const features = [
  { key: "Joya", href: "/platforms/joya", img: "/img/joya-hero-airport.webp", alt: "Joya digital human greeting travellers at an airport", tag: "Meet Joya", title: "A front desk that speaks Arabic and English", cta: "Meet Joya" },
  { key: "Business Brain", href: "/platforms/business-brain", img: "/img/bb-shot-ask.webp", alt: "Business Brain Ask the Brain screen", tag: "Business Brain", title: "Ask the Brain anything, in Arabic", cta: "See it work" },
  { key: "Beto", href: "/platforms/beto", img: "/img/beto-run-dc.webp", alt: "Beto private AI running in a data centre", tag: "Beto", title: "Your own AI, on your own servers", cta: "Explore Beto" },
];

// Panels are anchored under their own nav item (the <li> is relative), centred on it.
const panel = "absolute left-1/2 top-full -translate-x-1/2 overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_rgba(11,31,58,0.18)]";
const label = "px-3 pb-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase";
const anim = { initial: { opacity: 0, y: -6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const } };

type Item = { name: string; href: string; desc: string; Icon: LucideIcon };

const serviceItems: Item[] = [
  { name: "Software development", desc: "Web, mobile and enterprise systems", Icon: Code2 },
  { name: "AI & automation", desc: "Arabic AI agents and digital humans", Icon: Sparkles },
  { name: "Cloud solutions", desc: "Hosting in UAE and KSA regions", Icon: Cloud },
  { name: "Cybersecurity", desc: "Testing, monitoring, PDPL compliance", Icon: ShieldCheck },
  { name: "Dedicated remote teams", desc: "Engineers, PMs, UI/UX and data", Icon: Users },
].map((x, i) => ({ ...x, href: `/services#${practices[i].id}` }));

const sectorIcons: Record<string, LucideIcon> = { banking: Landmark, government: Building2, "real-estate": Home, healthcare: HeartPulse, retail: ShoppingBag, hospitality: ConciergeBell, logistics: Truck };
const industryItems: Item[] = sectors.map((x) => ({ name: x.name, href: `/industries/${x.id}`, desc: "", Icon: sectorIcons[x.id] }));

const companyDesc: Record<string, [string, LucideIcon]> = {
  About: ["Our story, vision and values", Info], Leadership: ["The people behind GulfNext", Users],
  "Partner programme": ["Resell, refer or build with us", Handshake], Careers: ["Open roles in Dubai and Riyadh", Briefcase], Insights: ["Guides on AI, PDPL and cloud", Newspaper],
};
const companyItems: Item[] = companyLinks.map(([name, href]) => ({ name, href, desc: companyDesc[name][0], Icon: companyDesc[name][1] }));

function MenuItem({ it, onClose, compact }: { it: Item; onClose: () => void; compact?: boolean }) {
  return (
    <Link href={it.href} onClick={onClose} className={clsx("group flex items-center gap-3.5 rounded-sm transition-colors hover:bg-sand-50 focus-visible:bg-sand-50", compact ? "px-3 py-2.5" : "p-3")}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-sand-100 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
        <it.Icon aria-hidden className="size-[18px]" strokeWidth={1.7} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] font-semibold text-fg transition-colors group-hover:text-accent">{it.name}</span>
        {it.desc && <span className="text-[13px] leading-5 text-muted">{it.desc}</span>}
      </span>
      <ArrowRight aria-hidden className="size-4 shrink-0 -translate-x-1 text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}

function ListMenu({ title, items, onClose, width, cols = 1, footer }: { title: string; items: Item[]; onClose: () => void; width: number; cols?: 1 | 2; footer?: [string, string] }) {
  return (
    <motion.div {...anim} className={panel} style={{ width }} onMouseLeave={onClose}>
      <div className="p-3 pt-4">
        <span className={clsx(label, "block")}>{title}</span>
        <div className={clsx("grid gap-0.5", cols === 2 && "grid-cols-2")}>
          {items.map((it) => <MenuItem key={it.href} it={it} onClose={onClose} compact={!it.desc} />)}
        </div>
      </div>
      {footer && (
        <Link href={footer[1]} onClick={onClose} className="group flex items-center justify-between border-t border-line bg-sand-100 px-6 py-3.5 text-sm font-semibold text-fg hover:text-accent">
          {footer[0]}<ArrowRight aria-hidden className="size-4 text-accent transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </motion.div>
  );
}

function PlatformsMenu({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState(1);
  const f = features[active];
  return (
    <motion.div {...anim} className={clsx(panel, "w-[min(720px,calc(100vw-40px))]")} onMouseLeave={onClose}>
      <div className="flex">
        <div className="flex flex-1 flex-col gap-1 p-4">
          <span className={label}>Our platforms</span>
          {platforms.map((p, i) => (
            <Link key={p.name} href={p.href} onClick={onClose} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="group flex gap-3.5 rounded-sm p-3 transition-colors hover:bg-sand-100">
              <Image src={p.logo} alt="" width={40} height={40} className="size-10 shrink-0 rounded-sm" />
              <span className="flex flex-col gap-1">
                <span className="font-display text-base font-semibold text-fg transition-colors group-hover:text-accent">{p.name}</span>
                <span className="text-[13px] leading-5 text-muted">{p.desc}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link href={f.href} onClick={onClose} className="group hidden w-[260px] flex-col justify-between gap-3 bg-sand-100 p-5 md:flex">
          <span className="relative h-[140px] w-full overflow-hidden rounded-sm border border-line">
            <AnimatePresence initial={false}>
              <motion.span key={f.key} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                <Image src={f.img} alt={f.alt} fill sizes="220px" className={f.key === "Business Brain" ? "object-contain object-top p-2" : "object-cover object-top"} />
              </motion.span>
            </AnimatePresence>
          </span>
          <motion.span key={f.key} className="flex flex-col gap-1.5" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <span className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">{f.tag}</span>
            <span className="font-display text-[17px] font-medium leading-[22px] text-fg">{f.title}</span>
            <span className="text-[13px] font-semibold text-accent">{f.cta} →</span>
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
}

const menus: Record<MenuKey, (close: () => void) => React.ReactNode> = {
  services: (c) => <ListMenu title="Services" onClose={c} width={380} items={serviceItems} footer={["All services", "/services"]} />,
  industries: (c) => <ListMenu title="Industries" onClose={c} width={420} cols={2} items={industryItems} footer={["All industries", "/industries"]} />,
  platforms: (c) => <PlatformsMenu onClose={c} />,
  company: (c) => <ListMenu title="Company" onClose={c} width={380} items={companyItems} footer={["Talk to us", "/contact"]} />,
};

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  // At the top the header floats as a rounded bar; once the page scrolls it expands to full width.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { if (mobile) window.__lenis?.stop(); else window.__lenis?.start(); }, [mobile]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/platforms/joya" ? pathname.startsWith("/platforms") : href === "/about" ? ["/about", "/partners", "/careers", "/insights"].some((p) => pathname.startsWith(p)) : pathname.startsWith(href));

  return (
    <header className={clsx("fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(.16,1,.3,1)]", scrolled || mobile ? "px-0 pt-0" : "px-3 pt-3 md:px-6 md:pt-5")}>
      <div className={clsx(
        "mx-auto border bg-[var(--glass)] backdrop-blur-xl backdrop-saturate-150 transition-[max-width,border-radius,box-shadow,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
        scrolled || mobile
          ? "max-w-full rounded-none border-x-transparent border-t-transparent border-b-line shadow-[0_6px_24px_rgba(11,31,58,0.06)]"
          : "max-w-[1320px] rounded-sm border-line shadow-[0_12px_40px_rgba(11,31,58,0.10)]",
      )}>
      {/* Three zones on one grid: brand | navigation | utilities. */}
      <nav aria-label="Main" className={clsx("relative mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-6 px-5 transition-[height] duration-500 xl:grid-cols-[1fr_auto_1fr] lg:px-8", scrolled ? "h-[72px] xl:px-[76px]" : "h-16")}>
        <Link href="/" aria-label="GulfNext Digital home" className="justify-self-start"><Logo /></Link>

        <ul className="hidden h-full items-center gap-1 xl:flex">
          {mainNav.map((item) => {
            const key = "menu" in item ? (item.menu as MenuKey) : null;
            const active = isActive(item.href);
            return (
              <li key={item.label} className={clsx("relative flex h-full items-center gap-0.5 px-3 after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:origin-left after:bg-accent after:transition-transform after:duration-300", active || (key !== null && open === key) ? "after:scale-x-100" : "after:scale-x-0")} onMouseEnter={() => setOpen(key)}>
                <Link href={item.href} className={clsx("text-sm transition-colors hover:text-accent", active ? "font-semibold text-accent" : "text-body")} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
                <AnimatePresence>{key && open === key && <div key={key}>{menus[key](() => setOpen(null))}</div>}</AnimatePresence>
                {key && (
                  <button type="button" aria-expanded={open === key} aria-label={`${item.label} menu`} onClick={() => setOpen((v) => (v === key ? null : key))}
                    className="flex size-6 items-center justify-center rounded-sm text-muted hover:text-accent">
                    <ChevronDown aria-hidden className={clsx("size-3.5 transition-transform duration-300", open === key && "rotate-180")} />
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-3">
          {SHOW_LANGUAGE_SWITCH && (
            <Link href="/ar" lang="ar" className="hidden h-9 items-center rounded-sm border border-line-strong px-3 text-[13px] font-medium text-body transition-colors hover:border-accent hover:text-accent xl:flex" aria-label="Arabic version">
              EN <span aria-hidden className="mx-1.5 text-line-strong">|</span> <span className="font-arabic">عربي</span>
            </Link>
          )}
          <ThemeToggle className="hidden xl:flex" />
          <span aria-hidden className="hidden h-6 w-px bg-line-strong xl:block" />
          <div className="hidden sm:block"><Button href="/contact" size="sm">Talk to us</Button></div>

        <a href={site.phoneHref} aria-label={`Call GulfNext Digital, ${site.phoneLabel} ${site.phone}`} className="flex size-10 items-center justify-center rounded-sm border border-line-strong text-fg xl:hidden">
          <Phone className="size-[18px]" aria-hidden />
        </a>
        <button onClick={() => setMobile((v) => !v)} aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}
          className="flex size-10 items-center justify-center rounded-sm border border-line-strong text-fg xl:hidden">
          {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        </div>

      </nav>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 top-0 -z-10 flex flex-col overflow-y-auto bg-bg px-6 pt-28 pb-10 xl:hidden">
            <ul className="flex flex-col">
              {[...mainNav.map((m) => ({ label: m.label, href: m.href })), { label: "Leadership", href: "/about/leadership" }, { label: "Contact", href: "/contact" }].map((l, i) => (
                <motion.li key={l.href + l.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={l.href} className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold text-fg">
                    {l.label}<span className="text-accent">→</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={site.phoneHref} className="text-base text-fg">{site.phoneLabel}: {site.phone}</a>
              <a href={`mailto:${site.email}`} className="text-base text-accent">{site.email}</a>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                {SHOW_LANGUAGE_SWITCH && <Link href="/ar" lang="ar" className="flex h-10 items-center rounded-sm border border-line-strong px-3 text-sm text-body">EN <span aria-hidden className="mx-1.5 text-line-strong">|</span> <span className="font-arabic">عربي</span></Link>}
                <ThemeToggle /><Button href="/contact" size="sm">Talk to us</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
