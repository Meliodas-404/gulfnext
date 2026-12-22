"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Play } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui";
import { L, localeFromPath } from "@/lib/i18n";

const t = {
  en: {
    tag: "JOYA · AI RECEPTIONIST FOR THE GCC",
    h1a: "Joya", h1b: "AI powered intelligent receptionist",
    sub: "Your first impression, powered by artificial intelligence.",
    lead: "Joya welcomes your visitors, answers their questions, recommends the right products and services, and represents your brand in Arabic and English.",
    demo: "Book a demo", how: "See how it works",
    online: "Online now",
    greet: "Welcome! I'm Joya, your AI receptionist. How may I assist you today?",
    hello: "Hello and welcome! مرحباً بك. Ask me anything about our services.",
    cta: "Click Joya to say hello",
    fig: "Joya, the AI receptionist, greeting visitors",
  },
  ar: {
    tag: "جويا · موظفة استقبال بالذكاء الاصطناعي لدول الخليج",
    h1a: "جويا", h1b: "موظفة استقبال ذكية بالذكاء الاصطناعي",
    sub: "انطباعك الأول، مدعوم بالذكاء الاصطناعي.",
    lead: "ترحب جويا بزوارك، وتجيب عن أسئلتهم، وتقترح المنتجات والخدمات المناسبة، وتمثل علامتك بالعربية والإنجليزية.",
    demo: "احجز عرضاً", how: "شاهد كيف تعمل",
    online: "متصلة الآن",
    greet: "أهلاً بك! أنا جويا، موظفة الاستقبال الذكية. كيف أقدر أساعدك اليوم؟",
    hello: "مرحباً بك! Hello and welcome. اسألني أي شيء عن خدماتنا.",
    cta: "انقر على جويا لتلقي التحية",
    fig: "جويا، موظفة الاستقبال بالذكاء الاصطناعي، ترحب بالزوار",
  },
};

/** Typewriter that restarts whenever `text` changes. */
function useTyped(text: string, on: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) { setN(text.length); return; }
    setN(0);
    const id = window.setInterval(() => setN((x) => (x >= text.length ? (window.clearInterval(id), x) : x + 1)), 28);
    return () => window.clearInterval(id);
  }, [text, on]);
  return text.slice(0, n);
}

export function JoyaHero() {
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const c = t[locale];
  const idle = useRef<HTMLVideoElement>(null);
  const hello = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [ready, setReady] = useState(false);
  const [waving, setWaving] = useState(false);
  const [msg, setMsg] = useState<"greet" | "hello">("greet");
  const typed = useTyped(msg === "greet" ? c.greet : c.hello, motionOk);

  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotionOk(ok);
    if (!ok) return;
    const v = idle.current; if (!v) return;
    v.src = v.canPlayType("video/webm") ? "/video/joya-idle.webm" : "/video/joya-idle.mp4";
    v.play().catch(() => {});
  }, []);

  const sayHello = () => {
    setMsg("hello");
    const h = hello.current; if (!motionOk || !h) return;
    if (!h.src) h.src = "/video/joya-hello.mp4";
    h.currentTime = 0; setWaving(true); h.play().catch(() => setWaving(false));
  };

  return (
    <section aria-labelledby="joya-hero" className="p-3">
      <div className="relative flex min-h-[calc(100svh-24px)] overflow-hidden rounded-sm bg-[#0e0d10] lg:min-h-[860px]">
        {/* Joya, live: still photo first, idle loop on top, wave on click. Mirrored in Arabic so she stays clear of the text. */}
        <button type="button" onClick={sayHello} aria-label={c.cta} className={clsx("absolute inset-0 cursor-pointer", ar && "-scale-x-100")}>
          <Image src="/img/joya-hero-live.webp" alt={c.fig} fill priority sizes="100vw" className="object-cover object-[65%_30%]" />
          <video ref={idle} muted loop playsInline aria-hidden onPlaying={() => setReady(true)}
            className={clsx("absolute inset-0 size-full object-cover object-[65%_30%] transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} />
          <video ref={hello} muted playsInline aria-hidden onEnded={() => setWaving(false)} preload="none"
            className={clsx("absolute inset-0 size-full object-cover object-[65%_30%] transition-opacity duration-300", waving ? "opacity-100" : "opacity-0")} />
        </button>
        <div aria-hidden className={clsx("pointer-events-none absolute inset-0", ar ? "bg-[linear-gradient(270deg,rgba(14,13,16,0.95)_0%,rgba(14,13,16,0.75)_38%,transparent_62%)]" : "bg-[linear-gradient(90deg,rgba(14,13,16,0.95)_0%,rgba(14,13,16,0.75)_38%,transparent_62%)]", "max-lg:bg-[linear-gradient(180deg,rgba(14,13,16,0.85)_0%,rgba(14,13,16,0.55)_50%,rgba(14,13,16,0.95)_100%)]")} />

        <div className="pointer-events-none relative flex w-full flex-col justify-end gap-8 px-5 pt-[130px] pb-10 md:px-10 lg:w-[680px] lg:justify-center lg:px-16">
          <div className="flex items-center gap-3">
            <Image src="/img/joya-avatar.webp" alt="" width={36} height={36} className="size-9 object-contain" />
            <span className="text-xs font-medium tracking-[0.16em] text-[#F19A4A]">{c.tag}</span>
          </div>
          <h1 id="joya-hero" className="flex flex-col gap-3">
            <span className="hero-line font-display text-[clamp(64px,9vw,128px)] leading-[0.9] font-bold tracking-[-0.03em] text-white">{c.h1a}</span>
            <span className="hero-rest text-[clamp(22px,2.4vw,30px)] font-semibold text-white">{c.h1b}</span>
          </h1>
          <div className="hero-rest flex max-w-[540px] flex-col gap-3">
            <p className="text-[17px] font-semibold text-white">{c.sub}</p>
            <p className="text-[16px] leading-7 text-white/75">{c.lead}</p>
          </div>
          <div className="hero-rest pointer-events-auto flex flex-wrap gap-3">
            <Button href={L("/contact", locale)}>{c.demo}</Button>
            <Button href="#joya-how" variant="ghost" icon="none"><span className="inline-flex items-center gap-2.5"><Play aria-hidden className="size-3.5 fill-white" />{c.how}</span></Button>
          </div>
        </div>

        {/* Chat bubble and hint */}
        <div className={clsx("pointer-events-none absolute top-[44%] hidden w-[330px] flex-col gap-3 md:flex", ar ? "left-[6%]" : "right-[6%]")}>
          <div className="rounded-2xl border border-white/12 bg-[#18171c]/85 p-4 shadow-2xl backdrop-blur" aria-live="polite">
            <div className="mb-2 flex items-center justify-between text-[11px] tracking-[0.12em] text-white/60">
              <span className="flex items-center gap-1.5"><span className="flex gap-0.5"><i className="size-1 rounded-full bg-white/70" /><i className="size-1 rounded-full bg-white/70" /><i className="size-1 rounded-full bg-white/70" /></span>JOYA</span>
              <span className="flex items-center gap-1.5"><span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />{c.online}</span>
            </div>
            <p className="min-h-[54px] text-[15px] leading-6 text-white">{typed}<span className="ms-0.5 inline-block h-4 w-px animate-pulse bg-white/70 align-middle" /></p>
          </div>
        </div>
        <button type="button" onClick={sayHello}
          className={clsx("absolute bottom-8 flex items-center gap-2 rounded-full border border-white/15 bg-[#18171c]/80 px-4 py-2.5 text-[13px] text-white backdrop-blur transition-colors hover:bg-[#18171c]", ar ? "left-[6%]" : "right-[6%]")}>
          <span className="size-2 animate-pulse rounded-full bg-[#F19A4A]" />{c.cta}
        </button>
      </div>
    </section>
  );
}
