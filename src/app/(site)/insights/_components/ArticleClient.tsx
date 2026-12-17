"use client";
import { useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

/** Wraps the article body and draws a thin primary reading progress bar at the top of the viewport. */
export function ReadingProgress({ children }: { children: ReactNode }) {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <div ref={ref}>
      <motion.div aria-hidden style={{ scaleX }} className={ar ? "fixed inset-x-0 top-0 z-[60] h-[3px] origin-right bg-primary" : "fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-primary"} />
      {children}
    </div>
  );
}

const iconBtn = "relative flex size-11 items-center justify-center rounded-sm border border-line-strong text-body transition-colors hover:border-primary hover:text-accent";

/** LinkedIn, X and copy link buttons with a small "Copied" confirmation. */
export function ShareButtons({ path, title }: { path: string; title: string }) {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window !== "undefined" ? `${window.location.origin}${path}` : path);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: ignore */
    }
  };
  const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

  return (
    <div className="flex gap-2 pt-6">
      <button type="button" aria-label={ar ? "شارك على لينكدإن" : "Share on LinkedIn"} className={iconBtn} onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`)}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" /></svg>
      </button>
      <button type="button" aria-label={ar ? "شارك على إكس" : "Share on X"} className={iconBtn} onClick={() => open(`https://x.com/intent/post?url=${encodeURIComponent(url())}&text=${encodeURIComponent(title)}`)}>
        <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4z" /></svg>
      </button>
      <button type="button" aria-label={ar ? (copied ? "تم نسخ الرابط" : "انسخ الرابط") : copied ? "Link copied" : "Copy link"} className={iconBtn} onClick={copy}>
        {copied ? (
          <Check aria-hidden className="size-4 text-accent" />
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>
        )}
        <AnimatePresence>
          {copied && (
            <motion.span
              role="status"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              style={{ x: "-50%" }}
              className="absolute -top-8 left-1/2 rounded-sm bg-primary px-2 py-1 font-mono text-[11px] whitespace-nowrap text-on-primary"
            >
              {ar ? "تم النسخ" : "Copied"}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
