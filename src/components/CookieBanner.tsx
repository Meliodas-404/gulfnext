"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { Button } from "./ui";
import { usePathname } from "next/navigation";
import { L, localeFromPath, ui } from "@/lib/i18n";

type Consent = { necessary: true; analytics: boolean; marketing: boolean };
const KEY = "gn-consent";

/** PDPL friendly consent: necessary only by default, opt in for the rest. */
export function CookieBanner() {
  const locale = localeFromPath(usePathname() || "/");
  const tc = ui[locale].cookie;
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const [c, setC] = useState<Consent>({ necessary: true, analytics: false, marketing: false });

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    const reopen = () => {
      try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v) setC({ necessary: true, analytics: !!v.analytics, marketing: !!v.marketing }); } catch {}
      setPrefs(true); setOpen(true);
    };
    window.addEventListener("gn:cookies", reopen);
    const t = saved ? 0 : window.setTimeout(() => setOpen(true), 2200);
    return () => { window.removeEventListener("gn:cookies", reopen); clearTimeout(t); };
  }, []);

  const save = (v: Consent) => {
    try { localStorage.setItem(KEY, JSON.stringify({ ...v, at: Date.now() })); } catch {}
    window.dispatchEvent(new Event("gn:consent"));
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog" aria-label={tc.title} dir={locale === "ar" ? "rtl" : "ltr"}
          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-4 bottom-4 z-[90] max-w-[440px] rounded-sm border border-line-strong bg-surface/95 p-6 shadow-2xl backdrop-blur-md sm:left-6 sm:right-auto sm:bottom-6"
        >
          <div className="mb-3 flex items-center gap-3">
            <Cookie className="size-5 text-primary" aria-hidden />
            <span className="font-display text-[17px] font-bold text-fg">{tc.title}</span>
          </div>
          <p className="text-sm leading-[22px] text-muted">
            {tc.body}{" "}
            <Link href={L("/legal#cookies", locale)} className="text-accent underline underline-offset-2">{tc.policy}</Link>
          </p>

          {prefs && (
            <div className="mt-5 flex flex-col border-t border-line">
              {([["necessary", tc.necessary, tc.necessaryD], ["analytics", tc.analytics, tc.analyticsD], ["marketing", tc.marketing, tc.marketingD]] as const).map(([k, l, d]) => (
                <label key={k} className="flex items-center justify-between gap-4 border-b border-line py-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-fg">{l}</span>
                    <span className="text-xs text-subtle">{d}</span>
                  </span>
                  <button
                    type="button" role="switch" aria-checked={c[k]} disabled={k === "necessary"}
                    onClick={() => k !== "necessary" && setC({ ...c, [k]: !c[k] })}
                    className={`inline-flex h-6 w-11 !min-h-0 !min-w-0 shrink-0 items-center rounded-full p-0.5 transition-colors ${c[k] ? "justify-end bg-primary" : "justify-start bg-line-strong"} disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    {/* Knob sits at the "on" end when checked (mirrors automatically in Arabic). */}
                    <span aria-hidden className="block size-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
                  </button>
                </label>
              ))}
            </div>
          )}

          {/* Accept and Reject carry equal weight; Manage opens the choices. */}
          <div className="mt-5 grid grid-cols-2 gap-2 [&>button]:flex [&>button>span]:w-full">
            <Button size="sm" icon="none" variant="secondary" className="w-full justify-center" onClick={() => save({ necessary: true, analytics: false, marketing: false })}>{tc.reject}</Button>
            <Button size="sm" icon="none" variant="secondary" className="w-full justify-center" onClick={() => save({ necessary: true, analytics: true, marketing: true })}>{tc.accept}</Button>
            {prefs ? (
              <div className="col-span-2 flex [&>button]:flex [&>button]:w-full [&>button>span]:w-full">
                <Button size="sm" icon="none" className="w-full justify-center" onClick={() => save(c)}>{tc.save}</Button>
              </div>
            ) : (
              <button type="button" onClick={() => setPrefs(true)} className="col-span-2 py-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-primary-strong">{tc.manage}</button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
