"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui";

const StoryScene = dynamic(() => import("./StoryScene"), { ssr: false });

const steps = [
  { n: "01", word: "Design.", title: "We design it with you", body: "Discovery, architecture and UX in Arabic and English, shaped around your regulator and your customers.", img: "/img/chevron-shards.webp", alt: "Glass shards assembling into the GulfNext chevron" },
  { n: "02", word: "Build.", title: "We build on proven platforms", body: "Custom engineering accelerated by our own products: Joya, Business Brain and Beto.", img: "/img/chevron-three.webp", alt: "The chevron split into three glass chevrons" },
  { n: "03", word: "Run.", title: "We run it after launch", body: "In region hosting, monitoring and continuous improvement under a clear service agreement.", img: "/img/chevron-glass.webp", alt: "A single glass chevron turning in light" },
];

/**
 * Pinned scroll chapter: Design → Build → Run. The 3D stays inside this section.
 * Desktop: sticky stage, text steps on the left, three.js chevron on the right.
 * Mobile / reduced motion: stacked steps with the storyboard renders.
 */
export function DeliveryStory() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [p, setP] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setLive(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!live) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      progress.current = v;
      setP((old) => (Math.abs(old - v) > 0.004 ? v : old));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live]);

  const active = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
  const stepFill = (i: number) => Math.min(1, Math.max(0, (p - i / 3) * 3));

  if (!live) {
    return (
      <section aria-labelledby="story-title" className="container-x section-y flex flex-col gap-12">
        <div data-reveal className="flex flex-col gap-5">
          <Eyebrow>How we deliver</Eyebrow>
          <h2 id="story-title" className="h2 text-fg">Design. Build. Run.</h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} data-reveal className="flex flex-col gap-5 rounded-sm border border-line bg-surface p-5">
              <div className="relative aspect-square overflow-hidden rounded-sm bg-navy-900">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
              </div>
              <span className="font-mono text-xs tracking-[0.14em] text-accent">{s.n}</span>
              <h3 className="font-display text-xl font-bold text-fg">{s.title}</h3>
              <p className="text-[15px] leading-6 text-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="story-title" className="relative h-[320vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="container-x grid w-full items-center gap-16 lg:grid-cols-[1fr_1.15fr]">
          {/* Copy */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-5">
              <Eyebrow>How we deliver</Eyebrow>
              <h2 id="story-title" className="font-display text-[clamp(44px,5.4vw,80px)] leading-[1] font-medium tracking-[-0.03em] text-fg">
                {steps.map((s, i) => (
                  <span key={s.n} className={clsx("transition-colors duration-500", i === active ? "text-fg" : i < active ? "text-accent" : "text-subtle")}>
                    {s.word}{" "}
                  </span>
                ))}
              </h2>
            </div>
            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.n} className="relative flex gap-6 py-6">
                  {/* One line per step: the divider itself fills as the step plays */}
                  <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line">
                    <span className="block h-px origin-left bg-accent" style={{ transform: `scaleX(${stepFill(i)})` }} />
                  </span>
                  <span className="font-mono text-sm text-accent">{s.n}</span>
                  <div className={clsx("flex flex-1 flex-col gap-2 transition-opacity duration-500", i === active ? "opacity-100" : "opacity-70")}>
                    <h3 className="font-display text-xl font-bold text-fg">{s.title}</h3>
                    <p className={clsx("max-w-[440px] text-[15px] leading-6 text-body transition-[max-height,opacity] duration-500", i === active ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0")}>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Stage */}
          <div className="relative aspect-[1/1.05] w-full">
            <StoryScene progress={progress} />
          </div>
        </div>
      </div>
    </section>
  );
}
