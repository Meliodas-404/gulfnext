"use client";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import clsx from "clsx";

/**
 * Wraps a list whose items carry data-idx. The picture panel beside it follows the hovered
 * or focused item, and tilts gently with the pointer. On phones the panel sits above the list.
 */
export function HoverStage({ images, children, dark = false }: { images: { src: string; alt: string; caption?: string }[]; children: ReactNode; dark?: boolean }) {
  const [idx, setIdx] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  const pick = (e: React.SyntheticEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-idx]");
    if (el) setIdx(Number(el.dataset.idx));
  };
  const tilt = (e: React.PointerEvent) => {
    const s = stage.current; if (!s || e.pointerType !== "mouse") return;
    const r = s.getBoundingClientRect();
    s.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`);
    s.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
  };
  const reset = () => { stage.current?.style.setProperty("--rx", "0deg"); stage.current?.style.setProperty("--ry", "0deg"); };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14" onPointerOver={pick} onFocus={pick}>
      <div className="order-2 lg:order-1">{children}</div>
      <div className="order-1 lg:sticky lg:top-28 lg:order-2" style={{ perspective: "1200px" }}>
        <div ref={stage} onPointerMove={tilt} onPointerLeave={reset}
          className={clsx("hover-stage relative aspect-[4/3] w-full overflow-hidden rounded-sm", dark ? "bg-white/5 shadow-[0_40px_100px_rgba(67,178,229,0.18)]" : "bg-surface-2 shadow-[0_30px_80px_rgba(11,31,58,0.14)]")}>
          {images.map((im, i) => (
            <Image key={im.src} src={im.src} alt={i === idx ? im.alt : ""} aria-hidden={i !== idx} fill sizes="(min-width:1024px) 460px, 100vw"
              className={clsx("object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)]", i === idx ? "scale-100 opacity-100" : "scale-[1.06] opacity-0")} />
          ))}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(11,31,58,0.7)_100%)]" />
          {images[idx]?.caption && (
            <p key={idx} className="scenario-msg absolute start-5 bottom-4 text-sm font-medium text-white">{images[idx].caption}</p>
          )}
          <div aria-hidden className="absolute end-4 top-4 flex gap-1.5">
            {images.map((_, i) => <span key={i} className={clsx("h-1.5 rounded-full transition-all duration-500", i === idx ? "w-6 bg-white" : "w-1.5 bg-white/50")} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
