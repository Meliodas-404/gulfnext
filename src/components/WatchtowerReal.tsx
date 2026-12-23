"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export type WatchtowerRealCopy = {
  title: string; intro: string; note: string;
  steps: [string, string, string, string];
  tabWatch: string; tabAsk: string;
  spots: [string, string, string, string, string];
  live: string; light: string; dark: string;
  phoneAsk: string; phoneAct: string;
};

/** Hotspots on the real command centre screenshot (percent of the image). */
const SPOTS = [
  { x: 1, y: 15.5, w: 19, h: 47.5 },    // needs action + business units
  { x: 76, y: 1.5, w: 23.5, h: 19 },    // today
  { x: 76, y: 21, w: 23.5, h: 35 },     // leaders
  { x: 30, y: 10, w: 44, h: 75 },       // live map
  { x: 76, y: 70.5, w: 23.5, h: 24.5 }, // live feed
];
const FRAMES = ["/img/wt-live-1.webp", "/img/wt-live-2.webp", "/img/wt-live-3.webp"];

/**
 * The real Business Brain screens: the Watch Tower command centre on desktop with a moving
 * highlight, then Ask Brain and Decide on the phone. Plays on its own; steps are clickable.
 */
export function WatchtowerReal({ c }: { c: WatchtowerRealCopy }) {
  const [step, setStep] = useState(0);
  const [spot, setSpot] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const [frame, setFrame] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (!seen || hold || still) return;
    const t = window.setTimeout(() => {
      if (step === 1 && spot < SPOTS.length - 1) { setSpot((s) => s + 1); return; }
      setSpot(0); setStep((s) => (s + 1) % 4);
    }, step === 1 ? 2600 : 4200);
    return () => window.clearTimeout(t);
  }, [step, spot, hold, seen, still]);

  useEffect(() => {
    if (step !== 0 || !seen || still) return;
    const t = window.setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), 1400);
    return () => window.clearInterval(t);
  }, [step, seen, still]);
  const desk = step <= 1;
  const shown = theme === "light" ? "/img/wt-live-light.webp" : step === 1 ? FRAMES[0] : FRAMES[frame];
  const sp = SPOTS[spot];

  return (
    <section aria-labelledby="bb-watchtower" className="section-y bg-navy-900 text-white">
      <div className="container-x flex flex-col gap-10">
        <div className="flex max-w-[760px] flex-col gap-4">
          <h2 id="bb-watchtower" className="h2 text-white">{c.title}</h2>
          <p className="text-[17px] leading-7 text-white/75">{c.intro}</p>
        </div>

        <ol className="grid grid-cols-2 gap-2 md:grid-cols-4" aria-label="Steps">
          {c.steps.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => { setStep(i); setSpot(0); setHold(true); }} aria-current={i === step ? "step" : undefined}
                className={clsx("flex w-full flex-col gap-2 rounded-sm border p-4 text-start transition-colors", i === step ? "border-[#0BB58C] bg-[#0BB58C]/10" : "border-white/15 hover:border-white/40")}>
                <span className="h-0.5 w-full overflow-hidden rounded bg-white/15">
                  <span key={`${i}-${step}-${spot}`} className={clsx("block h-full bg-[#0BB58C]", i < step ? "w-full" : i === step ? (hold || still ? "w-full" : "wt-progress") : "w-0")} />
                </span>
                <span className="text-[13px] text-white/60">0{i + 1}</span>
                <span className="text-[15px] leading-5 font-semibold">{s}</span>
              </button>
            </li>
          ))}
        </ol>

        <div ref={box} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
          className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)]">
          {/* Desktop: Watch Tower command centre */}
          <div className={clsx("transition-[opacity,transform] duration-700", desk ? "opacity-100" : "opacity-40 lg:scale-[0.97]")}>
            <div className="overflow-hidden rounded-[12px] border border-white/15 bg-[#0B1822] shadow-[0_60px_120px_rgba(11,181,140,0.35)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0F1F2B] px-4 py-2.5">
                <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" /></div>
                <span className="flex items-center gap-2 text-[12px] text-white/70"><span className="size-2 animate-pulse rounded-full bg-emerald-400" />{c.live}</span>
                <div className="flex rounded-full bg-white/10 p-0.5 text-[12px]">
                  {(["dark", "light"] as const).map((m) => (
                    <button key={m} type="button" onClick={() => { setTheme(m); setHold(true); }} aria-pressed={theme === m}
                      className={clsx("rounded-full px-3 py-1 transition-colors", theme === m ? "bg-[#0BB58C] font-semibold text-navy-900" : "text-white/70 hover:text-white")}>{m === "dark" ? c.dark : c.light}</button>
                  ))}
                </div>
              </div>
              <div className="relative aspect-[1470/739] overflow-hidden">
                {[...FRAMES, "/img/wt-live-light.webp"].map((src) => (
                  <Image key={src} src={src} alt={src === shown ? "Business Brain Watchtower live operations map" : ""} aria-hidden={src !== shown} fill sizes="(min-width:1024px) 62vw, 100vw"
                    className={clsx("object-cover transition-opacity duration-700", src === shown ? "opacity-100" : "opacity-0")} />
                ))}
                {step === 1 && (
                  <span aria-hidden className="pointer-events-none absolute rounded-[8px] border-2 border-[#0BB58C] shadow-[0_0_0_9999px_rgba(5,12,20,0.55),0_0_30px_rgba(11,181,140,0.6)] transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
                    style={{ left: `${sp.x}%`, top: `${sp.y}%`, width: `${sp.w}%`, height: `${sp.h}%` }} />
                )}
                {step === 1 && (
                  <span key={spot} className="scenario-msg absolute bottom-4 start-1/2 -translate-x-1/2 rounded-full bg-navy-900/90 px-4 py-2 text-[13px] font-medium whitespace-nowrap text-white backdrop-blur rtl:translate-x-1/2">{c.spots[spot]}</span>
                )}
              </div>
            </div>
          </div>

          {/* Phone: Ask Brain, then Decide */}
          <div className={clsx("mx-auto w-full max-w-[270px] transition-[opacity,transform] duration-700", desk ? "opacity-40 lg:scale-[0.95]" : "opacity-100")}>
            <div className="relative aspect-[520/1124] overflow-hidden rounded-[38px] border border-white/15 bg-white shadow-[0_40px_100px_rgba(11,181,140,0.35)]">
              <Image src="/img/bb-ui-home.webp" alt="" fill sizes="300px" className={clsx("object-cover transition-opacity duration-500", step <= 1 ? "opacity-100" : "opacity-0")} />
              <Image src="/img/bb-ui-ask.webp" alt="Business Brain Ask Brain on the phone" fill sizes="300px" className={clsx("object-cover transition-opacity duration-500", step === 2 ? "opacity-100" : "opacity-0")} />
              <Image src="/img/bb-ui-decide.webp" alt="Business Brain decisions on the phone" fill sizes="300px" className={clsx("object-cover transition-opacity duration-500", step === 3 ? "opacity-100" : "opacity-0")} />
            </div>
            <p key={step} className="scenario-msg mt-4 text-center text-[14px] text-white/75">{step === 3 ? c.phoneAct : c.phoneAsk}</p>
          </div>
        </div>
        <p className="text-xs text-white/50">{c.note}</p>
      </div>
    </section>
  );
}
