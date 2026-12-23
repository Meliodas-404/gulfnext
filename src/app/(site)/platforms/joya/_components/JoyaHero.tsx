"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Play, Square, Volume2 } from "lucide-react";
import clsx from "clsx";
import { Mark } from "@/components/brand";
import { Button } from "@/components/ui";
import { L, localeFromPath } from "@/lib/i18n";

const t = {
  en: {
    tag: "JOYA · AI RECEPTIONIST FOR THE GCC",
    h1a: "Joya", h1b: "AI powered intelligent receptionist",
    sub: "Your first impression, powered by artificial intelligence.",
    lead: "Joya welcomes your visitors, answers their questions, recommends the right products and services, and represents your brand in Arabic and English.",
    demo: "Book a demo", how: "See how it works",
    talk: "Talk to Joya", hint: "Tap Joya or pick a question. She answers out loud.", stop: "Stop",
    fig: "Joya, the AI receptionist, greeting visitors",
    says: [
      { id: "hello", ask: "Say hello", text: "I am Joya, your receptionist. How may I help you today?" },
      { id: "who", ask: "What can you do?", text: "I am Joya, your AI receptionist. I can check your meeting, find someone for you, take a message." },
      { id: "human", ask: "Are you a real person?", text: "No, I am an AI receptionist." },
      { id: "unsure", ask: "What if you do not know?", text: "I do not have that one to hand. I can tell you who holds which office, check a meeting for you, or pass a message to the team. What would help?" },
    ],
  },
  ar: {
    tag: "جويا · موظفة استقبال بالذكاء الاصطناعي لدول الخليج",
    h1a: "جويا", h1b: "موظفة استقبال ذكية بالذكاء الاصطناعي",
    sub: "انطباعك الأول، مدعوم بالذكاء الاصطناعي.",
    lead: "ترحب جويا بزوارك، وتجيب عن أسئلتهم، وتقترح المنتجات والخدمات المناسبة، وتمثل علامتك بالعربية والإنجليزية.",
    demo: "احجز عرضاً", how: "شاهد كيف تعمل",
    talk: "تحدث إلى جويا", hint: "انقر على جويا أو اختر سؤالاً. تجيبك بصوتها بالإنجليزية مع ترجمة عربية.", stop: "إيقاف",
    fig: "جويا، موظفة الاستقبال بالذكاء الاصطناعي، ترحب بالزوار",
    says: [
      { id: "hello", ask: "ألقِ التحية", text: "أنا جويا، موظفة الاستقبال. كيف يمكنني مساعدتك اليوم؟" },
      { id: "who", ask: "ماذا يمكنك أن تفعلي؟", text: "أنا جويا، موظفة الاستقبال الذكية. يمكنني التحقق من موعدك، والعثور على من تبحث عنه، وتسجيل رسالة." },
      { id: "human", ask: "هل أنت شخص حقيقي؟", text: "لا، أنا موظفة استقبال بالذكاء الاصطناعي." },
      { id: "unsure", ask: "وإن لم تعرفي الإجابة؟", text: "لا تتوفر لدي هذه المعلومة الآن. يمكنني إخبارك بمن يشغل أي منصب، أو التحقق من موعد، أو إيصال رسالة إلى الفريق. ما الذي يفيدك؟" },
    ],
  },
};

/**
 * Joya in her GulfNext uniform, shown whole on a kiosk screen. Tapping her or a question plays
 * her recorded voice; the light behind her and the bars follow the sound, and the caption lights up
 * word by word. She leans toward the pointer.
 */
export function JoyaHero() {
  const locale = localeFromPath(usePathname() || "/");
  const c = t[locale];
  const root = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const voice = useRef<HTMLAudioElement>(null);
  const audio = useRef<{ ctx: AudioContext; node: AnalyserNode } | null>(null);
  const [cur, setCur] = useState(-1); // line being spoken, -1 when quiet
  const [p, setP] = useState(0);      // 0..1 through the line

  const stop = useCallback(() => {
    voice.current?.pause();
    setCur(-1); setP(0);
  }, []);

  const say = (i: number) => {
    const v = voice.current; if (!v) return;
    if (cur === i) { stop(); return; }
    // The analyser reads the loudness of her voice. Built on the first tap, when browsers allow sound.
    if (!audio.current) {
      try {
        const ctx = new AudioContext(), node = ctx.createAnalyser();
        node.fftSize = 256; node.smoothingTimeConstant = 0.6;
        ctx.createMediaElementSource(v).connect(node); node.connect(ctx.destination);
        audio.current = { ctx, node };
      } catch { /* no Web Audio: she still speaks, only the light stays still */ }
    }
    audio.current?.ctx.resume().catch(() => {});
    setP(0); setCur(i);
    v.src = `/video/joya-voice-${c.says[i].id}.m4a`;
    // A newer tap interrupts play(); only a real failure should reset her.
    v.play().catch((e: DOMException) => { if (e.name !== "AbortError") stop(); });
  };

  // While she speaks, her loudness drives --v (0..1) for the glow and the bars.
  useEffect(() => {
    const box = tilt.current; if (cur < 0 || !box) return;
    const data = new Uint8Array(128); let raf = 0;
    const tick = () => {
      const a = audio.current;
      if (a) { a.node.getByteFrequencyData(data); let sum = 0; for (let i = 2; i < 40; i++) sum += data[i]; box.style.setProperty("--v", Math.min(1, sum / 38 / 150).toFixed(3)); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); box.style.setProperty("--v", "0"); };
  }, [cur]);

  useEffect(() => () => { audio.current?.ctx.close().catch(() => {}); audio.current = null; }, []);

  useEffect(() => {
    const el = root.current, box = tilt.current;
    if (!el || !box) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Never leave her talking to an empty page.
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }, { threshold: 0.05 });
    io.observe(el);
    if (still || !window.matchMedia("(hover: hover)").matches) return () => io.disconnect();
    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (window.innerWidth / 2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (window.innerHeight / 2)));
      box.style.transform = `perspective(1400px) rotateY(${x * 5}deg) rotateX(${-y * 3}deg)`;
    };
    const leave = () => { box.style.transform = ""; };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => { io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [stop]);

  const words = cur >= 0 ? c.says[cur].text.split(" ") : [];

  return (
    <section ref={root} aria-labelledby="joya-hero" className="relative overflow-hidden bg-navy-900">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_74%_50%,rgba(11,181,140,0.16),transparent_70%)] rtl:-scale-x-100" />
      <div className="container-x relative grid items-center gap-10 pt-[92px] pb-14 lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:pt-[96px] lg:pb-6">
        <div className="flex flex-col gap-5 max-lg:order-2">
          <div className="flex items-center gap-3">
            <Image src="/img/joya-device-icon.webp" alt="" width={36} height={36} className="size-9 object-contain" />
            <span className="text-xs font-medium tracking-[0.16em] text-[#0BB58C]">{c.tag}</span>
          </div>
          <h1 id="joya-hero" className="flex flex-col gap-3">
            <span className="hero-line font-display text-[clamp(60px,6.4vw,96px)] leading-[0.95] rtl:leading-[1.45] font-bold tracking-[-0.03em] text-white">{c.h1a}</span>
            <span className="hero-rest text-[clamp(22px,2.4vw,30px)] font-semibold text-white">{c.h1b}</span>
          </h1>
          <div className="hero-rest flex max-w-[620px] flex-col gap-2">
            <p className="text-[17px] font-semibold text-white">{c.sub}</p>
            <p className="text-[16px] leading-7 text-white/75">{c.lead}</p>
          </div>
          <div className="hero-rest flex flex-wrap gap-3">
            <Button href={L("/contact", locale)}>{c.demo}</Button>
            <Button href="#joya-how" variant="ghost" icon="none"><span className="inline-flex items-center gap-2.5"><Play aria-hidden className="size-3.5 fill-white" />{c.how}</span></Button>
          </div>

          <div className="flex max-w-[720px] flex-col gap-3 border-t border-white/15 pt-5">
            <p aria-live="polite" className="min-h-[84px] text-[17px] leading-7 text-white sm:min-h-[56px]">
              {cur < 0
                ? <span className="flex items-start gap-2.5 text-white/75"><Volume2 aria-hidden className="mt-1 size-5 shrink-0 text-[#0BB58C]" />{c.hint}</span>
                : words.map((w, i) => <span key={i} className={clsx("transition-colors duration-200", i / words.length <= p ? "text-white" : "text-white/40")}>{w} </span>)}
            </p>
            <div role="group" aria-label={c.talk} className="flex flex-wrap gap-2">
              {c.says.map((s, i) => (
                <button key={s.id} type="button" onClick={() => say(i)} aria-pressed={cur === i}
                  className={clsx("inline-flex min-h-11 items-center gap-2 rounded-sm border px-4 text-[14px] text-white transition-colors", cur === i ? "border-[#0BB58C] bg-[#0BB58C]/15" : "border-white/20 hover:border-white/60")}>
                  {cur === i && <Square aria-hidden className="size-3 fill-current" />}{s.ask}
                  {cur === i && <span className="sr-only">{c.stop}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Joya only ever appears on a device. Here: a floor kiosk whose screen keeps her artwork's own 5:9 shape. */}
        <div data-joya-stage className="mx-auto max-lg:order-1">
          <div ref={tilt} className="flex flex-col items-center transition-transform duration-500 ease-out">
            <div className={clsx("rounded-[26px] border border-white/25 bg-[linear-gradient(160deg,#22343f_0%,#0a141c_45%,#13212c_100%)] px-3 pt-8 pb-3 transition-shadow duration-500", cur >= 0 ? "shadow-[0_30px_120px_rgba(11,181,140,0.4)]" : "shadow-[0_30px_100px_rgba(0,0,0,0.5)]")}>
              <span aria-hidden className="absolute start-1/2 top-3 size-2 -translate-x-1/2 rounded-full bg-black ring-2 ring-white/20 rtl:translate-x-1/2" />
              <button type="button" onClick={() => (cur >= 0 ? stop() : say(0))} aria-label={cur >= 0 ? c.stop : c.talk}
                className={clsx("relative block aspect-[5/9] h-[min(60svh,calc((100vw-80px)*1.8))] cursor-pointer overflow-hidden rounded-[12px] bg-navy-700 transition-shadow duration-500 lg:h-[clamp(460px,calc(100svh-262px),760px)]",
                  cur >= 0 ? "shadow-[0_0_0_2px_#0BB58C]" : "shadow-[0_0_0_1px_rgba(255,255,255,0.12)]")}>
                <Image src="/img/joya-gcc-lobby.webp" alt="" fill priority sizes="(min-width:1024px) 480px, 80vw" className="object-cover" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,27,41,0.35),rgba(12,27,41,0.1)_45%,rgba(12,27,41,0.75))]" />
                <span aria-hidden className="joya-aura absolute inset-x-[-10%] top-[4%] aspect-square rounded-full" />
                <span className="joya-sway absolute inset-x-0 bottom-0 top-[5%]">
                  <Image src="/img/joya-gcc-government.webp" alt={c.fig} fill priority sizes="(min-width:1024px) 480px, 80vw" className="object-contain object-bottom" />
                </span>
                <span aria-hidden className={clsx("absolute inset-x-0 bottom-6 flex h-10 items-center justify-center gap-1.5 transition-opacity duration-300", cur >= 0 ? "opacity-100" : "opacity-0")}>
                  {[0.45, 0.8, 1, 0.7, 0.95, 0.6, 0.4].map((k, i) => <span key={i} className="joya-bar w-1.5 rounded-full bg-white" style={{ ["--k" as string]: k }} />)}
                </span>
              </button>
              <Mark className="mx-auto mt-3 size-5 text-white" />
            </div>
            <span aria-hidden className="h-7 w-20 border-x border-white/15 bg-[linear-gradient(180deg,#13212c,#0a141c)]" />
            <span aria-hidden className="h-2.5 w-52 rounded-sm border border-white/15 bg-[#13212c]" />
            <audio ref={voice} preload="none" onEnded={stop}
              onTimeUpdate={(e) => { const v = e.currentTarget; if (v.duration) setP(Math.min(1, v.currentTime / v.duration + 0.06)); }} />
          </div>
        </div>
      </div>
    </section>
  );
}
