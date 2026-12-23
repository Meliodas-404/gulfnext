"use client";
import Image from "next/image";

/**
 * Industry challenges as glass cards with a 3D object each. The card tilts toward the pointer,
 * the object floats the other way for depth, and a light follows the pointer across the glass.
 */
export function ChallengeCards({ items }: { items: { t: string; img: string }[] }) {
  const move = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${y * -12}deg`); el.style.setProperty("--ry", `${x * 14}deg`);
    el.style.setProperty("--ox", `${x * -22}px`); el.style.setProperty("--oy", `${y * -22}px`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`); el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = (e: React.PointerEvent<HTMLLIElement>) => {
    const el = e.currentTarget;
    ["--rx", "--ry"].forEach((k) => el.style.setProperty(k, "0deg"));
    ["--ox", "--oy"].forEach((k) => el.style.setProperty(k, "0px"));
  };
  return (
    <ul className="grid gap-4 self-center sm:grid-cols-2" style={{ perspective: "1400px" }} data-no-fx>
      {items.map((x, i) => (
        <li key={x.t} onPointerMove={move} onPointerLeave={leave}
          className="group relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-[14px] border border-white/[0.08] bg-[linear-gradient(160deg,#1a1c21_0%,#101114_60%,#0c0d10_100%)] p-6 text-white transition-[transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:border-white/25">
          <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(360px_circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.08),transparent_60%)]" />
          <div className="absolute inset-x-0 top-0 h-[68%] transition-transform duration-500 ease-out [transform:translate3d(var(--ox,0),var(--oy,0),0)]">
            <Image src={x.img} alt="" fill sizes="(min-width:640px) 30vw, 90vw" className="ai-obj object-contain p-10" />
          </div>
          <span aria-hidden className="relative font-mono text-sm text-[#0BB58C]">{String(i + 1).padStart(2, "0")}</span>
          <p className="relative mt-2 font-display text-[19px] leading-7 font-semibold">{x.t}</p>
        </li>
      ))}
    </ul>
  );
}
