"use client";
import Image from "next/image";
import { useState } from "react";
import { MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type Leader, leaderHeading, leaderSub, leaderLocation } from "@/content/leaders";

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" /></svg>
);

/** Neutral silhouette shown until a real portrait is supplied. */
function Silhouette() {
  return (
    <svg viewBox="0 0 400 500" className="absolute inset-0 size-full" aria-hidden>
      <rect width="400" height="500" fill="var(--sand-100)" />
      <circle cx="200" cy="190" r="78" fill="var(--line-strong)" />
      <path d="M70 500c8-104 62-170 130-170s122 66 130 170z" fill="var(--line-strong)" />
    </svg>
  );
}

export function Portrait({ l, sizes, locale = "en" }: { l: Leader; sizes: string; locale?: "en" | "ar" }) {
  const heading = leaderHeading(l, locale);
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-sand-100">
      {l.photo ? (
        <Image src={l.photo} alt={locale === "ar" ? `صورة ${heading}${l.ar?.title ? `، ${l.ar.title}` : ""} في جلف نكست ديجيتال` : `Portrait of ${heading}${l.title ? `, ${l.title}` : ""} of GulfNext Digital`} fill sizes={sizes} className="object-cover" />
      ) : <Silhouette />}
    </div>
  );
}

/** Large leader card: bio in the card on desktop, tap opens a detail view on mobile. */
export function LeaderCard({ l, locale = "en" }: { l: Leader; locale?: "en" | "ar" }) {
  const [open, setOpen] = useState(false);
  const heading = leaderHeading(l, locale);
  const sub = leaderSub(l, locale);
  const loc = leaderLocation(l, locale);
  const bio = locale === "ar" ? l.ar?.bio ?? null : l.bio;
  const meta = (
    <>
      <h2 className="font-display text-2xl leading-8 font-semibold text-fg">{heading}</h2>
      {sub && <p className="text-[15px] text-body">{sub}</p>}
      {loc && <p className="flex items-center gap-1.5 text-sm text-muted"><MapPin aria-hidden className="size-4 text-accent" />{loc}</p>}
    </>
  );
  return (
    <article className="flex flex-col gap-5 rounded-sm border border-line bg-surface p-5 md:flex-row md:p-6">
      <button type="button" onClick={() => bio && setOpen(true)} className="w-full shrink-0 text-left md:w-[240px] md:cursor-default" aria-label={bio ? `Read more about ${heading}` : undefined} tabIndex={bio ? undefined : -1}>
        <Portrait l={l} locale={locale} sizes="(min-width:768px) 240px, 100vw" />
      </button>
      <div className="flex flex-1 flex-col gap-2">
        {meta}
        {bio && <p className="mt-2 hidden text-[15px] leading-6 text-muted md:block">{bio}</p>}
        {bio && <button type="button" onClick={() => setOpen(true)} className="mt-2 self-start text-sm font-semibold text-accent underline underline-offset-4 md:hidden">{locale === "ar" ? "اقرأ النبذة" : "Read bio"}</button>}
        {l.linkedin && (
          <a href={l.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${heading} on LinkedIn (opens in a new tab)`}
            className="mt-auto flex size-10 items-center justify-center self-start rounded-sm border border-line text-fg transition-colors hover:border-accent hover:text-accent">
            <LinkedIn />
          </a>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label={heading} className="fixed inset-0 z-[95] flex items-end bg-navy-900/60 md:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div className="flex max-h-[85svh] w-full flex-col gap-3 overflow-y-auto rounded-t-sm bg-surface p-6"
              initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="flex size-10 items-center justify-center self-end rounded-sm border border-line"><X className="size-5" aria-hidden /></button>
              {meta}
              <p className="text-[15px] leading-6 text-muted">{bio}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
