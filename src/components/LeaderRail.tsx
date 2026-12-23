"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { type Leader, leaderHeading, leaderSub } from "@/content/leaders";

/**
 * Leadership as a row of tall portrait cards (name and title over the photo), scrollable
 * sideways with snap points. Arrows appear only when the row is wider than the screen.
 */
export function LeaderRail({ leaders, locale = "en", title, intro }: { leaders: Leader[]; locale?: "en" | "ar"; title: string; intro: string }) {
  const ar = locale === "ar";
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = track.current; if (!el) return;
    const x = Math.abs(el.scrollLeft), max = el.scrollWidth - el.clientWidth;
    setEdge({ start: x <= 4, end: x >= max - 4 });
  }, []);
  useEffect(() => {
    measure();
    const el = track.current; if (!el) return;
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = track.current; if (!el) return;
    const card = el.querySelector("li")?.getBoundingClientRect().width ?? 300;
    el.scrollBy({ left: dir * (card + 16) * (ar ? -1 : 1), behavior: "smooth" });
  };
  const scrollable = !(edge.start && edge.end);
  const btn = "flex size-11 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:border-accent hover:bg-accent hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <section aria-labelledby="team-title" className="section-y overflow-hidden">
      <div className="container-x flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-[640px] flex-col gap-3">
            <h2 id="team-title" className="h2 text-fg">{title}</h2>
            <p className="text-[17px] leading-7 text-muted">{intro}</p>
          </div>
          {scrollable && (
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={ar ? "السابق" : "Previous"} className={btn}>
                <ChevronLeft aria-hidden className="size-5 rtl:-scale-x-100" />
              </button>
              <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={ar ? "التالي" : "Next"} className={btn}>
                <ChevronRight aria-hidden className="size-5 rtl:-scale-x-100" />
              </button>
            </div>
          )}
        </div>

        <ul ref={track} className={clsx("-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 xl:mx-0 xl:scroll-px-0 xl:px-0",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden")}>
          {leaders.map((l) => {
            const name = leaderHeading(l, locale);
            const role = leaderSub(l, locale);
            return (
              <li key={l.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-48px)/4)]">
                <figure className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-navy-900">
                  {l.photo && (
                    <Image src={l.photo} alt={ar ? `صورة ${name}` : `Portrait of ${name}`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 46vw, 78vw"
                      className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  )}
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-[65%] bg-[linear-gradient(180deg,rgb(12_27_41/0)_0%,rgb(12_27_41/0.12)_30%,rgb(12_27_41/0.55)_60%,rgb(12_27_41/0.92)_100%)]" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-white">
                    <span className="font-display text-[20px] leading-7 font-semibold">{name}</span>
                    {role && <span className="text-[14px] leading-5 text-white/80">{role}</span>}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
