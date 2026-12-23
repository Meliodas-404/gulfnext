"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun, ArrowRight, Briefcase, Building2, ChevronDown, Cloud, Code2, ConciergeBell, Handshake, HeartPulse, Home, Info, Landmark, Menu, Newspaper, Phone, ShieldCheck, ShoppingBag, Sparkles, Truck, Users, X, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./brand";
import { Button } from "./ui";
import { companyLinks, mainNav, platforms, practices, sectors, site } from "@/lib/site";
import { L, arDesc, localeFromPath, switchPath, tr, ui, type Locale } from "@/lib/i18n";

function ThemeToggle({ className, locale }: { className?: string; locale: Locale }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const set = (t: "light" | "dark") => {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("gn-theme", t); } catch {}
    setTheme(t);
  };
  const names = locale === "ar" ? { light: "الوضع الفاتح", dark: "الوضع الداكن", group: "مظهر الألوان" } : { light: "light theme", dark: "dark theme", group: "Colour theme" };
  return (
    <div role="radiogroup" aria-label={names.group} className={clsx("flex gap-0.5 rounded-sm border border-line-strong p-[3px]", className)}>
      {([["light", Sun], ["dark", Moon]] as const).map(([t, Icon]) => (
        <button key={t} type="button" role="radio" aria-checked={theme === t} aria-label={names[t]} onClick={() => set(t)}
          className={clsx("flex size-[30px] items-center justify-center rounded-sm transition-colors", theme === t ? "bg-accent text-white" : "text-muted hover:text-fg")}>
          <Icon className="size-[15px]" aria-hidden />
        </button>
      ))}
    </div>
  );
}

type MenuKey = "services" | "industries" | "platforms" | "company";
type Item = { name: string; href: string; desc: string; Icon: LucideIcon };

// Panels are anchored under their own nav item (the <li> is relative), centred on it.
const panel = "absolute left-1/2 top-full -translate-x-1/2 overflow-hidden rounded-sm border border-line bg-surface shadow-[0_24px_60px_rgba(12,27,41,0.18)]";
const label = "px-3 pb-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase";
const anim = { initial: { opacity: 0, y: -6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const } };
const arrow = "rtl:-scale-x-100";

const practiceIcons: LucideIcon[] = [Code2, Sparkles, Cloud, ShieldCheck, Users];
const practiceDescEn = ["Web, mobile and enterprise systems", "Arabic AI agents and digital humans", "Hosting in UAE and KSA regions", "Testing, monitoring, PDPL compliance", "Engineers, PMs, UI/UX and data"];
const sectorIcons: Record<string, LucideIcon> = { banking: Landmark, government: Building2, "real-estate": Home, healthcare: HeartPulse, retail: ShoppingBag, hospitality: ConciergeBell, logistics: Truck };
const companyEn: Record<string, [string, LucideIcon]> = {
  About: ["Our story, vision and values", Info], Leadership: ["The people behind GulfNext", Users],
  "Partner programme": ["Resell, refer or build with us", Handshake], Careers: ["Open roles in Dubai and Riyadh", Briefcase], Insights: ["Guides on AI, PDPL and cloud", Newspaper],
};

function MenuItem({ it, onClose, compact }: { it: Item; onClose: () => void; compact?: boolean }) {
  return (
    <Link href={it.href} onClick={onClose} className={clsx("group flex items-center gap-3.5 rounded-sm transition-colors hover:bg-surface-2 focus-visible:bg-surface-2", compact ? "px-3 py-2.5" : "p-3")}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-surface-2 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
        <it.Icon aria-hidden className="size-[18px]" strokeWidth={1.7} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] font-semibold text-fg transition-colors group-hover:text-accent">{it.name}</span>
        {it.desc && <span className="text-[13px] leading-5 text-muted">{it.desc}</span>}
      </span>
      <ArrowRight aria-hidden className={clsx("size-4 shrink-0 text-accent opacity-0 transition-all duration-200 group-hover:opacity-100", arrow)} />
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
          {footer[0]}<ArrowRight aria-hidden className={clsx("size-4 text-accent", arrow)} />
        </Link>
      )}
    </motion.div>
  );
}

function PlatformsMenu({ onClose, locale }: { onClose: () => void; locale: Locale }) {
  const [active, setActive] = useState(1);
  const ar = locale === "ar";
  const features = [
    { key: "Joya", href: L("/platforms/joya", locale), img: "/img/joya-hero-airport.webp", alt: ar ? "جويا ترحب بالمسافرين في المطار" : "Joya digital human greeting travellers at an airport", tag: ar ? "تعرّف على جويا" : "Meet Joya", title: ar ? "مكتب استقبال يتحدث العربية والإنجليزية" : "A front desk that speaks Arabic and English", cta: ar ? "تعرّف على جويا" : "Meet Joya" },
    { key: "Business Brain", href: L("/platforms/business-brain", locale), img: "/img/bb-shot-ask.webp", alt: ar ? "شاشة اسأل في بزنس برين" : "Business Brain Ask the Brain screen", tag: ar ? "بزنس برين" : "Business Brain", title: ar ? "اسأل عن أي شيء، بالعربية" : "Ask the Brain anything, in Arabic", cta: ar ? "شاهده يعمل" : "See it work" },
    { key: "Beto", href: L("/platforms/beto", locale), img: "/img/beto-run-dc.webp", alt: ar ? "بيتو يعمل في مركز بيانات" : "Beto private AI running in a data centre", tag: ar ? "بيتو" : "Beto", title: ar ? "ذكاؤك الاصطناعي على خوادمك" : "Your own AI, on your own servers", cta: ar ? "اكتشف بيتو" : "Explore Beto" },
  ];
  const f = features[active];
  return (
    <motion.div {...anim} className={clsx(panel, "w-[min(720px,calc(100vw-40px))]")} onMouseLeave={onClose}>
      <div className="flex">
        <div className="flex flex-1 flex-col gap-1 p-4">
          <span className={label}>{ui[locale].nav.ourPlatforms}</span>
          {platforms.map((p, i) => (
            <Link key={p.name} href={L(p.href, locale)} onClick={onClose} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="group flex gap-3.5 rounded-sm p-3 transition-colors hover:bg-surface-2">
              <Image src={p.logo} alt="" width={40} height={40} className={`size-10 shrink-0 ${p.logo.includes("joya") ? "object-contain" : "rounded-sm"}`} />
              <span className="flex flex-col gap-1">
                <span className="font-display text-base font-semibold text-fg transition-colors group-hover:text-accent">{tr(p.name, locale)}</span>
                <span className="text-[13px] leading-5 text-muted">{ar ? arDesc[p.name] : p.desc}</span>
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
            <span className="text-[13px] font-semibold text-accent">{f.cta} {ar ? "←" : "→"}</span>
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
}

export function Nav() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const ar = locale === "ar";
  const t = ui[locale];
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  // Round 2 brief: a solid full width bar. It gains a thin shadow after the top of the page,
  // hides while scrolling down and returns as soon as the visitor scrolls up.
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // On the home page the header is see-through over the full screen hero, then turns solid.
  const isHome = /^\/(ar\/?)?$/.test(pathname);
  const [overHero, setOverHero] = useState(isHome);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setOverHero(isHome && y < window.innerHeight - 96);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 240); last = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);
  useEffect(() => { if (mobile) window.__lenis?.stop(); else window.__lenis?.start(); }, [mobile]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const menus = useMemo(() => {
    const serviceItems: Item[] = practices.map((p, i) => ({ name: tr(p.id, locale) === p.id ? p.name : tr(p.id, locale), href: L(`/services/${p.id}`, locale), desc: ar ? arDesc[p.id] : practiceDescEn[i], Icon: practiceIcons[i] }));
    const industryItems: Item[] = sectors.map((x) => ({ name: ar ? tr(x.id, locale) : x.name, href: L(`/industries/${x.id}`, locale), desc: "", Icon: sectorIcons[x.id] }));
    const companyItems: Item[] = companyLinks.map(([name, href]) => ({ name: tr(name, locale), href: L(href, locale), desc: ar ? arDesc[name] : companyEn[name][0], Icon: companyEn[name][1] }));
    return {
      services: (c: () => void) => <ListMenu title={t.nav.services} onClose={c} width={380} items={serviceItems} footer={[t.nav.allServices, L("/services", locale)]} />,
      industries: (c: () => void) => <ListMenu title={t.nav.industries} onClose={c} width={420} cols={2} items={industryItems} footer={[t.nav.allIndustries, L("/industries", locale)]} />,
      platforms: (c: () => void) => <PlatformsMenu onClose={c} locale={locale} />,
      company: (c: () => void) => <ListMenu title={t.nav.company} onClose={c} width={380} items={companyItems} footer={[t.nav.talk, L("/contact", locale)]} />,
    } as Record<MenuKey, (close: () => void) => React.ReactNode>;
  }, [locale, ar, t]);

  const labels: Record<string, string> = { Services: t.nav.services, Industries: t.nav.industries, Platforms: t.nav.platforms, "Case studies": t.nav.cases, Company: t.nav.company };
  const bare = ar ? pathname.replace(/^\/ar(?=\/|$)/, "") || "/" : pathname;
  const isActive = (href: string) => (href === "/platforms/joya" ? bare.startsWith("/platforms") : href === "/about" ? ["/about", "/partners", "/careers", "/insights"].some((p) => bare.startsWith(p)) : bare.startsWith(href));
  const other = switchPath(pathname, ar ? "en" : "ar");
  const langSwitch = (cls: string) => (
    <Link href={other} lang={ar ? "en" : "ar"} hrefLang={ar ? "en" : "ar"} aria-label={t.nav.languageLabel} className={cls}>
      {ar ? <>English <span aria-hidden className="mx-1.5 text-line-strong">|</span> <span className="font-arabic">عربي</span></> : <>EN <span aria-hidden className="mx-1.5 text-line-strong">|</span> <span className="font-arabic">عربي</span></>}
    </Link>
  );

  return (
    <header className={clsx("fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out", hidden && !mobile && open === null ? "-translate-y-full" : "translate-y-0")}>
      <div className={clsx(
        "border-b transition-[background-color,border-color,box-shadow] duration-300",
        overHero && !mobile && open === null
          ? "header-clear border-transparent bg-transparent shadow-none"
          : clsx("border-line bg-surface", scrolled || mobile ? "shadow-[0_4px_16px_rgba(12,27,41,0.06)]" : "shadow-none"),
      )}>
      {/* Three zones on one grid: brand | navigation | utilities. */}
      <nav aria-label={ar ? "القائمة الرئيسية" : "Main"} className={clsx("relative mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-6 px-5 transition-[height] duration-500 xl:grid-cols-[1fr_auto_1fr] lg:px-8", "h-[72px] xl:px-[76px]")}>
        <Link href={L("/", locale)} aria-label={ar ? "GulfNext Digital، الصفحة الرئيسية" : "GulfNext Digital home"} className="justify-self-start"><Logo /></Link>

        <ul className="hidden h-full items-center gap-1 xl:flex">
          {mainNav.map((item) => {
            const key = "menu" in item ? (item.menu as MenuKey) : null;
            const active = isActive(item.href);
            return (
              <li key={item.label} className={clsx("relative flex h-full items-center gap-0.5 px-3 after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-accent after:transition-transform after:duration-300", active || (key !== null && open === key) ? "after:scale-x-100" : "after:scale-x-0")} onMouseEnter={() => setOpen(key)}>
                <Link href={L(item.href, locale)} className={clsx("text-sm transition-colors hover:text-accent", active ? "font-semibold text-accent" : "text-body")} aria-current={bare === item.href ? "page" : undefined}>
                  {labels[item.label] ?? item.label}
                </Link>
                <AnimatePresence>{key && open === key && <div key={key}>{menus[key](() => setOpen(null))}</div>}</AnimatePresence>
                {key && (
                  <button type="button" aria-expanded={open === key} aria-label={`${labels[item.label] ?? item.label}`} onClick={() => setOpen((v) => (v === key ? null : key))}
                    className="flex size-6 items-center justify-center rounded-sm text-muted hover:text-accent">
                    <ChevronDown aria-hidden className={clsx("size-3.5 transition-transform duration-300", open === key && "rotate-180")} />
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-3">
          {langSwitch("hidden h-9 items-center rounded-sm border border-line-strong px-3 text-[13px] font-medium text-body transition-colors hover:border-accent hover:text-accent xl:flex")}
          <ThemeToggle className="hidden xl:flex" locale={locale} />
          <span aria-hidden className="hidden h-6 w-px bg-line-strong xl:block" />
          <div className="hidden sm:block"><Button href={L("/contact", locale)} size="sm">{t.nav.talk}</Button></div>
          <a href={site.phoneHref} aria-label={`${t.nav.call}, ${t.globalLine} ${site.phone}`} className="flex size-10 items-center justify-center rounded-sm border border-line-strong text-fg xl:hidden">
            <Phone className="size-[18px]" aria-hidden />
          </a>
          <button onClick={() => setMobile((v) => !v)} aria-label={mobile ? t.nav.menuClose : t.nav.menuOpen} aria-expanded={mobile}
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
              {[...mainNav.map((m) => ({ label: labels[m.label] ?? m.label, href: m.href })), { label: t.nav.leadership, href: "/about/leadership" }, { label: t.nav.contact, href: "/contact" }].map((l, i) => (
                <motion.li key={l.href + l.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={L(l.href, locale)} className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold text-fg">
                    {l.label}<span className="text-accent">{ar ? "←" : "→"}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={site.phoneHref} className="text-base text-fg">{t.globalLine}: <span dir="ltr">{site.phone}</span></a>
              <a href={`mailto:${site.email}`} className="text-base text-accent">{site.email}</a>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                {langSwitch("flex h-10 items-center rounded-sm border border-line-strong px-3 text-sm text-body")}
                <ThemeToggle locale={locale} /><Button href={L("/contact", locale)} size="sm">{t.nav.talk}</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
