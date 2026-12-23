import clsx from "clsx";

/** The GulfNext mark, from the 2026 master artwork: the letter G, and the arrow rising out of it. */
export const MARK_BOX = "0 0 130.68 132.87";
export const MARK_G = "M35.02,41.06v45.4c0,2.7,2.19,4.9,4.9,4.9h9.44l-14.33,14.45-17.93,18.09c-1.91,1.93-5.03,1.93-6.95,0l-8.71-8.75c-.91-.92-1.43-2.16-1.43-3.46V17.41c0-1.3.52-2.54,1.43-3.46L13.95,1.43c.92-.92,2.16-1.43,3.46-1.43h113.27v36.16H39.91c-2.7,0-4.9,2.19-4.9,4.9Z";
export const MARK_ARROW = "M130.68,49.78v79.67c0,1.89-1.53,3.42-3.42,3.42h-21.04c-1.89,0-3.42-1.53-3.42-3.42v-28.9l-31.94,31.43H30.76l6.35-6.25,34.92-34.37,13.1-12.89.71-.7h-32.86c-1.89,0-3.42-1.53-3.42-3.42v-21.15c0-1.89,1.53-3.42,3.42-3.42h77.68Z";

/** The mark on its own. The G inherits currentColor; the arrow is always emerald unless `mono`. */
export function Mark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox={MARK_BOX} className={className} aria-hidden="true">
      <path d={MARK_G} fill="currentColor" />
      <path d={MARK_ARROW} fill={mono ? "currentColor" : "#0BB58C"} />
    </svg>
  );
}

/**
 * The official GulfNext Digital logo (2026 brand pack). The white version is used on dark backgrounds:
 * tone="light" forces it; otherwise the header over the hero and dark mode switch through CSS.
 */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={clsx("brand-logo relative inline-flex h-10 items-center", tone === "light" && "is-light", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/gulfnext-logo-2026.svg" alt="GulfNext Digital" width={514} height={117} className="logo-dark h-full w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/gulfnext-logo-2026-light.svg" alt="" aria-hidden width={506} height={115} className="logo-light absolute inset-y-0 start-0 h-full w-auto" />
    </span>
  );
}
