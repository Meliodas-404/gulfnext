import clsx from "clsx";

/** The GulfNext chevron mark, drawn from the logo geometry. */
export function Chevron({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 95 134" className={className} aria-hidden="true">
      <path d="M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z" fill={fill} />
    </svg>
  );
}

/**
 * Logo placement: the existing artwork set in one colour so it sits cleanly on the new palette
 * (navy on sand by default, white on navy with tone="light"). Wordmark reads "GulfNext Digital".
 */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light"; full?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-2", tone === "light" ? "text-white" : "text-fg", className)}>
      <Chevron className="h-5 w-[14px]" />
      <span className="font-display text-[17px] font-extrabold tracking-[-0.02em] whitespace-nowrap">
        GulfNext <span className="font-semibold">Digital</span>
      </span>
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
      <g fill="none" stroke="#2FB7AE" strokeWidth="2">
        <circle r="38" />
        <circle r="150" strokeOpacity="0.35" />
        {arms.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <g transform="translate(0 -95) rotate(-90) scale(0.42) translate(-47 -67)">
              <path d="M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z" />
            </g>
          </g>
        ))}
        <rect x="-27" y="-27" width="54" height="54" transform="rotate(45)" />
        <rect x="-27" y="-27" width="54" height="54" />
      </g>
    </svg>
  );
}
