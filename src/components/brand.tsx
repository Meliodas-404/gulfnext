import clsx from "clsx";

/** The GulfNext chevron, traced from the master logo file (Gulfnext-asset.zip). 95 x 134 box. */
export const CHEVRON_PATH = "M 0 16.4 L 0 32.7 26.4 49.6 C 41 58.8 52.9 66.4 52.9 66.4 C 52.9 66.5 52.9 66.6 52.9 66.7 C 52.8 66.9 42 73.8 26.4 83.7 C 12 92.9 0.1 100.4 0.1 100.5 C 0 100.5 0 108.1 0 117.3 L 0 134 44.9 105.1 C 95.1 72.8 90.5 75.8 91.4 74.9 C 95.6 70.9 96.2 64.2 92.6 59.5 C 92.1 58.8 90.8 57.6 90.1 57.1 C 89.7 56.9 69.4 44 45 28.5 C 20.5 13 0.3 0.2 0.2 0.1 L -0 -0 0 16.4";

/** The GulfNext chevron mark (exact brand geometry). */
export function Chevron({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 95 134" className={className} aria-hidden="true">
      <path d={CHEVRON_PATH} fill={fill} />
    </svg>
  );
}

/**
 * The official GulfNext Digital logo (master artwork from the brand pack): black chevron and wordmark
 * with G and N in brand blue. A white version is used on dark backgrounds. tone="light" forces white;
 * otherwise the header over the hero and dark mode switch to white through CSS (.logo-on-dark).
 */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light"; full?: boolean }) {
  return (
    <span className={clsx("brand-logo relative inline-flex h-9 items-center", tone === "light" && "is-light", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/gulfnext-logo.webp" alt="GulfNext Digital" width={571} height={160} className="logo-dark h-full w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/gulfnext-logo-light.webp" alt="" aria-hidden width={571} height={160} className="logo-light absolute inset-y-0 start-0 h-full w-auto" />
    </span>
  );
}

/**
 * Full GulfNext Digital lockup, as in the master logo: large chevron on the left,
 * one colour (inherits currentColor), wordmark on one line.
 * Use `className` to size it via font size (everything scales in em).
 */
export function Lockup({ className }: { className?: string; mono?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-[0.32em] font-display leading-none font-extrabold tracking-[-0.035em]", className)} aria-label="GulfNext Digital">
      <Chevron className="h-[1em] w-auto shrink-0" />
      <span className="whitespace-nowrap">GulfNext <span className="font-semibold">Digital</span></span>
    </span>
  );
}

/** Arabic eight point rosette built from eight chevrons. Decorative. */
export function Rosette({ className }: { className?: string }) {
  const arms = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="-200 -200 400 400" className={clsx("pointer-events-none", className)} aria-hidden="true">
      <g fill="none" stroke="#43B2E5" strokeWidth="2">
        <circle r="38" />
        <circle r="150" strokeOpacity="0.35" />
        {arms.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <g transform="translate(0 -95) rotate(-90) scale(0.42) translate(-47 -67)">
              <path d={CHEVRON_PATH} />
            </g>
          </g>
        ))}
        <rect x="-27" y="-27" width="54" height="54" transform="rotate(45)" />
        <rect x="-27" y="-27" width="54" height="54" />
      </g>
    </svg>
  );
}
