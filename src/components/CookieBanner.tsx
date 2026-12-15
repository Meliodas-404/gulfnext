"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { Button } from "./ui";

type Consent = { necessary: true; analytics: boolean; marketing: boolean };
const KEY = "gn-consent";

/** PDPL friendly consent: necessary only by default, opt in for the rest. */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const [c, setC] = useState<Consent>({ necessary: true, analytics: false, marketing: false });

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (!saved) { const t = setTimeout(() => setOpen(true), 2200); return () => clearTimeout(t); }
    const reopen = () => { setPrefs(true); setOpen(true); };
    window.addEventListener("gn:cookies", reopen);
    return () => window.removeEventListener("gn:cookies", reopen);
  }, []);

  const save = (v: Consent) => {
    try { localStorage.setItem(KEY, JSON.stringify({ ...v, at: Date.now() })); } catch {}
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog" aria-label="Cookie preferences"
          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-4 bottom-4 z-[90] max-w-[440px] rounded-sm border border-line-strong bg-surface/95 p-6 shadow-2xl backdrop-blur-md sm:left-6 sm:right-auto sm:bottom-6"
        >
          <div className="mb-3 flex items-center gap-3">
            <Cookie className="size-5 text-primary" aria-hidden />
            <span className="font-display text-[17px] font-bold text-fg">Your privacy</span>
          </div>
          <p className="text-sm leading-[22px] text-muted">
            We use necessary cookies to run this site. With your consent we also use analytics to improve it.{" "}
            <Link href="/legal" className="text-accent underline-offset-2 hover:underline">Cookie policy</Link>
          </p>

          {prefs && (
            <div className="mt-5 flex flex-col border-t border-line">
              {([["necessary", "Necessary", "Always on"], ["analytics", "Analytics", "Usage stats"], ["marketing", "Marketing", "Campaign tracking"]] as const).map(([k, l, d]) => (
                <label key={k} className="flex items-center justify-between border-b border-line py-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-fg">{l}</span>
                    <span className="text-xs text-subtle">{d}</span>
                  </span>
                  <button
                    type="button" role="switch" aria-checked={c[k]} disabled={k === "necessary"}
                    onClick={() => k !== "necessary" && setC({ ...c, [k]: !c[k] })}
                    className={`relative h-6 w-11 rounded-full transition-colors ${c[k] ? "bg-primary" : "bg-line-strong"} disabled:opacity-60`}
                  >
                    <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-transform ${c[k] ? "translate-x-[22px]" : "translate-x-0.5"}`} />
                  </button>
                </label>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            <Button size="sm" icon="none" onClick={() => save({ necessary: true, analytics: true, marketing: true })}>Accept all</Button>
            {prefs ? (
              <Button size="sm" icon="none" variant="secondary" onClick={() => save(c)}>Save choices</Button>
            ) : (
              <Button size="sm" icon="none" variant="secondary" onClick={() => save({ necessary: true, analytics: false, marketing: false })}>Necessary only</Button>
            )}
            {!prefs && (
              <button onClick={() => setPrefs(true)} className="px-2 text-sm font-semibold text-muted transition-colors hover:text-fg">
                Preferences
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
