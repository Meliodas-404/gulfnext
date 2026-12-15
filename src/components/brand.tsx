import clsx from "clsx";

/** The GulfNext chevron mark, drawn from the logo geometry. */
export function Chevron({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 95 134" className={className} aria-hidden="true">
      <path d="M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z" fill={fill} />
    </svg>
  );
}

export function Logo({ className, full = false }: { className?: string; full?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-2", className)}>
      <Chevron className="h-5 w-[14px] text-primary" />
      <span className="font-display text-[17px] font-extrabold tracking-[-0.02em] text-fg">
        {full ? (
          <>
            <span className="text-primary">G</span>ulf<span className="text-primary">N</span>ext{" "}
            <span className="font-medium text-[#A9C4E4]">Digital</span>
          </>
        ) : (
          "GulfNext"
        )}
      </span>
    </span>
  );
}

/**
 * Full GulfNext Digital lockup, as in the master logo: large chevron on the left,
 * "GulfNext" with the G and N in Signal Sky, and "Digital" set beneath, right aligned.
 * Use `className` to size it via font size (everything scales in em).
 */
export function Lockup({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-[0.32em] font-display leading-none font-extrabold tracking-[-0.035em]", className)} aria-label="GulfNext Digital">
      <Chevron className="h-[1.62em] w-auto shrink-0" fill={mono ? "currentColor" : "#45B1E5"} />
      <span className="flex flex-col items-end">
        <span>
          <span className={mono ? undefined : "text-[#45B1E5]"}>G</span>ulf<span className={mono ? undefined : "text-[#45B1E5]"}>N</span>ext
        </span>
        <span className="text-[0.52em] tracking-[-0.02em]">Digital</span>
      </span>
    </span>
  );
}

/** Arabic eight point rosette built from eight chevrons. Decorative. */
export function Rosette({ className }: { className?: string }) {
  const arms = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="-200 -200 400 400" className={clsx("pointer-events-none", className)} aria-hidden="true">
      <g fill="none" stroke="#45B1E5" strokeWidth="2">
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
