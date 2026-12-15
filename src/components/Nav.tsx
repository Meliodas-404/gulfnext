"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./brand";
import { Button } from "./ui";
import { mainNav, platforms } from "@/lib/site";

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as "dark" | "light") || "dark");
  }, []);
  const set = (t: "dark" | "light") => {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("gn-theme", t); } catch {}
    setTheme(t);
  };
  return { theme, set };
}

function ThemeToggle({ className }: { className?: string }) {
  const { theme, set } = useTheme();
  return (
    <div role="radiogroup" aria-label="Colour theme" className={clsx("flex gap-0.5 rounded-sm border border-line-strong p-[3px]", className)}>
      {([["light", Sun], ["dark", Moon]] as const).map(([t, Icon]) => (
        <button
          key={t} role="radio" aria-checked={theme === t} aria-label={`${t} theme`}
          onClick={() => set(t)}
          className={clsx(
            "flex size-[30px] items-center justify-center rounded-sm transition-colors duration-200",
            theme === t ? "bg-primary/20 text-accent" : "text-muted hover:text-fg",
          )}
        >
          <Icon className="size-[15px]" aria-hidden />
        </button>
      ))}
    </div>
  );
}

const features = [
  { key: "Joya", href: "/platforms/joya", img: "/img/joya-hero-airport.webp", alt: "Joya digital human greeting travellers at an airport", tag: "MEET JOYA", title: "A front desk that speaks Arabic and English", cta: "Meet Joya" },
  { key: "Business Brain", href: "/platforms/business-brain", img: "/img/bb-shot-ask.webp", alt: "Business Brain Ask the Brain screen", tag: "NEW IN BUSINESS BRAIN", title: "Ask the Brain anything, in Arabic", cta: "See it work" },
  { key: "Beto", href: "/platforms/beto", img: "/img/beto-run-dc.webp", alt: "Beto private AI running in a data centre", tag: "BETO PRIVATE CLOUD", title: "Your own AI, on your own servers", cta: "Explore Beto" },
];

function MegaMenu({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState(1);
  const f = features[active];
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="absolute left-1/2 top-[calc(100%+12px)] w-[min(960px,calc(100vw-40px))] -translate-x-1/2 overflow-hidden rounded-sm border border-line bg-surface shadow-[0_40px_80px_rgba(0,0,0,0.5)]"
      onMouseLeave={onClose}
    >
      <div className="flex">
        <div className="flex flex-1 flex-col gap-1 p-5">
          <span className="px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-subtle">OUR PLATFORMS</span>
          {platforms.map((p) => (
            <Link key={p.name} href={p.href} onClick={onClose}
              onMouseEnter={() => setActive(Math.max(0, features.findIndex((x) => x.key === p.name)))}
              onFocus={() => setActive(Math.max(0, features.findIndex((x) => x.key === p.name)))}
              className="group flex gap-3.5 rounded-sm p-3 transition-colors hover:bg-primary/[0.08]">
              <Image src={p.logo} alt="" width={40} height={40} className="size-10 shrink-0 rounded-sm" />
              <span className="flex flex-col gap-1">
                <span className="font-display text-base font-bold text-fg transition-colors group-hover:text-accent">{p.name}</span>
                <span className="text-[13px] leading-5 text-muted">{p.desc}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="hidden w-[240px] flex-col gap-1 border-l border-line p-5 md:flex">
          <span className="py-2 font-mono text-[11px] tracking-[0.14em] text-subtle">SOLUTIONS</span>
          {["Real estate", "Retail & FMCG", "Healthcare", "Government", "Hospitality"].map((s) => (
            <Link key={s} href="/industries" onClick={onClose} className="py-2 text-sm text-body transition-colors hover:text-accent">{s}</Link>
          ))}
        </div>
        <Link href={f.href} onClick={onClose}
          className="group hidden w-[260px] flex-col justify-between gap-3 bg-navy p-5 lg:flex">
          <span className="relative h-[140px] w-full overflow-hidden rounded-sm border border-line">
            <AnimatePresence initial={false}>
              <motion.span key={f.key} className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                <Image src={f.img} alt={f.alt} fill sizes="220px" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              </motion.span>
            </AnimatePresence>
          </span>
          <motion.span key={f.key} className="flex flex-col gap-1.5"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{f.tag}</span>
            <span className="font-display text-[17px] font-medium leading-[22px] text-fg">{f.title}</span>
            <span className="text-[13px] font-semibold text-accent">{f.cta} →</span>
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => { setMega(false); setMobile(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobile) window.__lenis?.stop(); else window.__lenis?.start();
  }, [mobile]);

  const isActive = (href: string) =>
    href === "/platforms" ? pathname.startsWith("/platforms") : pathname.startsWith(href);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-4 z-50 flex justify-center px-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:top-8",
        hidden && !mega && !mobile && "-translate-y-[140%]",
      )}
    >
      <nav aria-label="Main" className="relative flex items-center gap-7 rounded-sm border border-line bg-[var(--glass)] py-2 pr-2 pl-5 shadow-[0_8px_30px_rgba(12,13,16,0.06)] backdrop-blur-xl backdrop-saturate-150">
        <Link href="/" aria-label="GulfNext Digital home" className="relative"><Logo /></Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => (
            <li key={item.label} className="relative">
              {"mega" in item && item.mega ? (
                <button
                  aria-expanded={mega} aria-haspopup="true"
                  onClick={() => setMega((v) => !v)} onMouseEnter={() => setMega(true)}
                  className={clsx("flex items-center gap-1.5 text-sm transition-colors hover:text-accent", isActive(item.href) || mega ? "font-semibold text-accent" : "text-body")}
                >
                  {item.label}
                  <ChevronDown aria-hidden className={clsx("size-3 transition-transform duration-300", mega && "rotate-180")} />
                </button>
              ) : (
                <Link href={item.href} onMouseEnter={() => setMega(false)}
                  className={clsx("text-sm transition-colors hover:text-accent", isActive(item.href) ? "font-semibold text-accent" : "text-body")}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link href="/ar" lang="ar" className="font-arabic text-sm text-body transition-colors hover:text-accent">العربية</Link>
          </li>
        </ul>

        <ThemeToggle className="hidden lg:flex" />
        <div className="hidden sm:block"><Button href="/contact" size="sm">Talk to us</Button></div>

        <button
          onClick={() => setMobile((v) => !v)} aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}
          className="flex size-10 items-center justify-center rounded-sm border border-line-strong text-fg lg:hidden"
        >
          {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <AnimatePresence>{mega && <MegaMenu onClose={() => setMega(false)} />}</AnimatePresence>
      </nav>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 -z-10 flex flex-col bg-bg px-6 pt-28 pb-10 lg:hidden"
          >
            <ul className="flex flex-col">
              {[...mainNav.filter((m) => !("mega" in m)), ...platforms.map((p) => ({ label: p.name, href: p.href })), { label: "Insights", href: "/insights" }, { label: "Contact", href: "/contact" }].map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={l.href} className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-bold text-fg">
                    {l.label}<span className="text-accent">→</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-4">
              <ThemeToggle />
              <Link href="/ar" lang="ar" className="font-arabic text-base text-body">العربية</Link>
              <Button href="/contact" size="sm">Talk to us</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
