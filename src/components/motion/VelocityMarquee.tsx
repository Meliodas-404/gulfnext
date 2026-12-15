import { Chevron } from "../brand";

/** Big outlined statement band that reacts to scroll speed. */
export function VelocityMarquee({ items }: { items: string[] }) {
  const row = (
    <span className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-10">
          <span className="outline-text font-display text-[clamp(56px,9vw,148px)] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap">{t}</span>
          <Chevron className="h-[0.5em] w-auto text-primary text-[clamp(56px,9vw,148px)]" />
        </span>
      ))}
    </span>
  );
  return (
    <div data-velocity aria-hidden className="overflow-hidden border-y border-line py-10 lg:py-14">
      <div data-velocity-track className="flex w-max will-change-transform">{row}{row}</div>
    </div>
  );
}
