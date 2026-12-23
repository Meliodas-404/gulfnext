"use client";
import clsx from "clsx";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Check, CodeXml, Database, PenTool, Kanban, Server, TestTube, X } from "lucide-react";
import { Mark } from "@/components/brand";
import { Button } from "@/components/ui";

type Id = "software" | "ai" | "cloud" | "security" | "teams";
export type BentoCard = { id: Id; title: string; body: string; href: string };

/** Sample words inside the little scenes. */
const words = {
  en: {
    form: ["New request", "Name", "Service", "Send"], ask: "وين وصل طلبي؟", answer: "Your request is approved. Shall I send you a copy?",
    region: "Gulf region", open: "Open", fixed: "Fixed", risks: ["Shared account", "Open port", "Old version", "Missing log", "Weak password rule"], join: "Joins your sprint",
  },
  ar: {
    form: ["طلب جديد", "الاسم", "الخدمة", "إرسال"], ask: "Where is my request?", answer: "تمت الموافقة على طلبك. هل أرسل لك نسخة؟",
    region: "داخل الخليج", open: "مفتوحة", fixed: "تم الإصلاح", risks: ["حساب مشترك", "منفذ مفتوح", "إصدار قديم", "سجل مفقود", "كلمة مرور ضعيفة"], join: "ينضم إلى فريقك",
  },
};
type Words = (typeof words)["en"];

/** Marks the element while it is on screen (CSS scenes run only then) and counts a slow beat for scenes that need steps. */
function useBeat(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; el.toggleAttribute("data-live", seen); }, { threshold: 0.25 });
    io.observe(el);
    const id = setInterval(() => { if (seen && !document.hidden) setBeat((b) => b + 1); }, ms);
    return () => { io.disconnect(); clearInterval(id); };
  }, [ms]);
  return { ref, beat };
}

/** One screen, two languages: the whole layout turns round when the language changes. */
function SoftwareScene({ ar }: { ar: boolean }) {
  const { ref, beat } = useBeat(3200);
  const arabic = (beat % 2 === 1) !== ar;
  return (
    <div ref={ref} className="grid h-full place-items-center p-6">
      <div dir="ltr" className="w-full max-w-[300px] overflow-hidden rounded-[12px] border border-line bg-surface shadow-[0_24px_60px_rgba(12,27,41,0.16)]">
        <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}
          <span className="relative ms-auto grid grid-cols-2 rounded-full border border-line p-0.5 text-center text-[11px] font-semibold">
            <span className={clsx("absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]", arabic && "translate-x-full")} />
            <span className={clsx("relative px-2.5 py-0.5", arabic ? "text-muted" : "text-on-primary")}>EN</span>
            <span className={clsx("relative px-2.5 py-0.5", arabic ? "text-on-primary" : "text-muted")}>ع</span>
          </span>
        </div>
        <div className="grid">
          {(["en", "ar"] as const).map((l) => {
            const show = (l === "ar") === arabic, f = words[l].form;
            return (
              <div key={l} dir={l === "ar" ? "rtl" : "ltr"} className={clsx("col-start-1 row-start-1 flex flex-col gap-3 p-4 transition-[opacity,translate,filter] duration-500 ease-[cubic-bezier(.16,1,.3,1)]", show ? "opacity-100" : clsx("opacity-0 blur-[3px]", l === "ar" ? "translate-x-8" : "-translate-x-8"))}>
                <span className="font-display text-[16px] font-semibold text-fg">{f[0]}</span>
                {[1, 2].map((k) => (
                  <span key={k} className="flex flex-col gap-1.5"><span className="text-[12px] text-muted">{f[k]}</span><span className="flex h-8 items-center rounded-md border border-line px-2.5"><span className={clsx("h-1.5 rounded-full bg-line-strong", k === 1 ? "w-24" : "w-16")} /></span></span>
                ))}
                <span className="mt-1 self-start rounded-md bg-primary px-4 py-1.5 text-[12px] font-semibold text-on-primary">{f[3]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** She listens, understands, answers. */
function AiScene({ w, ar }: { w: Words; ar: boolean }) {
  const { ref, beat } = useBeat(1500);
  const step = beat === 0 ? 3 : beat % 5; // the resting picture is the finished exchange
  const pop = (on: boolean) => clsx("transition-[opacity,translate,scale] duration-500 ease-[cubic-bezier(.16,1,.3,1)]", on ? "opacity-100" : "translate-y-3 scale-95 opacity-0");
  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-3 p-6">
      <div className="flex h-14 items-center justify-center gap-[5px]" aria-hidden>
        {Array.from({ length: 21 }, (_, i) => <span key={i} className="bento-bar" style={{ "--i": i, "--h": `${26 + ((i * 37) % 70)}%` } as CSSProperties} />)}
      </div>
      <span dir={ar ? "ltr" : "rtl"} className={clsx("max-w-[80%] self-end rounded-[14px] rounded-ee-[4px] bg-primary px-4 py-2.5 text-[14px] font-medium text-on-primary", pop(step >= 1))}>{w.ask}</span>
      <span className={clsx("flex max-w-[88%] items-start gap-2.5 self-start rounded-[14px] rounded-es-[4px] border border-line bg-surface px-4 py-2.5 text-[14px] leading-5 text-fg shadow-[0_10px_30px_rgba(12,27,41,0.08)]", pop(step >= 2))}>
        <Mark className="mt-0.5 size-4 shrink-0 text-fg" />{w.answer}
      </span>
    </div>
  );
}

/** Every platform, feeding one place that stays in the region. */
function CloudScene({ w, icons }: { w: Words; icons: ReactNode[] }) {
  const { ref } = useBeat(60000);
  const at = [[62, 178], [122, 74], [238, 74], [298, 178]];
  return (
    <div ref={ref} className="relative grid h-full place-items-center overflow-hidden">
      <div className="relative aspect-[360/290] w-full max-w-[400px]">
        <svg viewBox="0 0 360 290" className="absolute inset-0 size-full" aria-hidden>
          {[62, 100, 138, 178].map((r, i) => <circle key={r} cx="180" cy="222" r={r} className="bento-ripple" style={{ "--i": i } as CSSProperties} />)}
          {at.map(([x, y], i) => {
            const d = `M${x},${y} Q${(x + 180) / 2 + (x < 180 ? 18 : -18)},${y + 34} 180,222`;
            return <g key={i} fill="none"><path d={d} stroke="var(--line-strong)" /><path d={d} pathLength={100} className="bento-flow" style={{ "--i": i } as CSSProperties} /></g>;
          })}
        </svg>
        {at.map(([x, y], i) => (
          <span key={i} style={{ left: `${x / 3.6}%`, top: `${y / 2.9}%`, "--i": i } as CSSProperties} className="bento-bob absolute grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-black/5 bg-white shadow-[0_12px_30px_rgba(12,27,41,0.14)] [&_svg]:size-6">{icons[i]}</span>
        ))}
        <span style={{ top: `${222 / 2.9}%` }} className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full bg-[#0C1B29] px-5 py-3 text-[14px] font-semibold whitespace-nowrap text-white shadow-[0_0_0_6px_rgba(11,181,140,0.16),0_16px_40px_rgba(11,181,140,0.35)]"><Mark className="size-4" />{w.region}</span>
      </div>
    </div>
  );
}

/** Findings go in open and come out fixed. Two copies of one moving list, cut at the band. */
function SecurityScene({ w }: { w: Words }) {
  const { ref } = useBeat(60000);
  const list = (fixed: boolean) => (
    <div className="bento-fall flex flex-col">
      {[...w.risks, ...w.risks].map((t, i) => (
        <span key={i} className="flex h-[64px] items-center py-1.5">
          <span className="flex h-full w-full items-center gap-3 rounded-[10px] border border-line bg-surface px-3.5">
            <span className={clsx("grid size-7 shrink-0 place-items-center rounded-full", fixed ? "bg-[#0BB58C]/15 text-accent" : "bg-danger/12 text-danger")}>{fixed ? <Check className="size-4" strokeWidth={2.5} /> : <X className="size-4" strokeWidth={2.5} />}</span>
            <span className="flex flex-col"><span className="text-[13px] leading-4 font-semibold text-fg">{t}</span><span className="text-[12px] leading-4 text-muted">{fixed ? w.fixed : w.open}</span></span>
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div ref={ref} className="grid h-full place-items-center px-6">
      <div className="relative h-[320px] w-full max-w-[250px] [mask-image:linear-gradient(transparent,#000_18%,#000_82%,transparent)]">
        <div className="absolute inset-0 overflow-hidden [clip-path:inset(0_0_50%_0)]">{list(false)}</div>
        <div className="absolute inset-0 overflow-hidden [clip-path:inset(50%_0_0_0)]">{list(true)}</div>
        <span className="bento-band absolute inset-x-[-14px] top-1/2 grid h-12 -translate-y-1/2 place-items-center rounded-[12px] bg-[linear-gradient(90deg,#0C1B29,#087A5F,#0C1B29)] text-white"><Mark className="size-5" /></span>
      </div>
    </div>
  );
}

/** People with different skills arrive as one team. */
function TeamsScene({ w }: { w: Words }) {
  const { ref } = useBeat(60000);
  const people = [[CodeXml, -120, 8], [PenTool, -62, 44], [Database, 0, 4], [TestTube, 64, 40], [Server, 122, 10], [Kanban, 18, 74]] as const;
  return (
    <div ref={ref} className="relative h-full overflow-hidden">
      <svg viewBox="0 0 360 290" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full" aria-hidden>
        <defs><linearGradient id="bento-funnel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0BB58C" stopOpacity="0.04" /><stop offset="1" stopColor="#0BB58C" stopOpacity="0.3" /></linearGradient></defs>
        <path d="M0,0 H360 C300,90 214,110 208,184 H152 C146,110 60,90 0,0Z" fill="url(#bento-funnel)" />
      </svg>
      {people.map(([Icon, x, y], i) => (
        <span key={i} style={{ "--x": `${x}px`, "--y": `${y}px`, "--i": i } as CSSProperties} className="bento-drop absolute top-0 left-1/2 grid size-11 place-items-center rounded-full border border-line bg-surface text-accent shadow-[0_10px_24px_rgba(12,27,41,0.12)]"><Icon className="size-5" strokeWidth={1.7} /></span>
      ))}
      <span className="absolute top-[176px] left-1/2 grid size-[68px] -translate-x-1/2 place-items-center rounded-full bg-[#0C1B29] text-white shadow-[0_0_0_7px_rgba(11,181,140,0.18),0_16px_36px_rgba(11,181,140,0.35)]"><Mark className="size-7" /></span>
      <span className="absolute top-[258px] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-fg shadow-[0_10px_24px_rgba(12,27,41,0.1)]"><Check className="size-4 text-accent" strokeWidth={2.5} />{w.join}</span>
    </div>
  );
}

/** Services page: each practice as a card with a small working scene, and the next step as the last card. */
export function ServiceBento({ locale, title, note, cards, cloudIcons, cta }: {
  locale: "en" | "ar"; title: string; note: string; cards: BentoCard[]; cloudIcons: ReactNode[]; cta: { title: string; body: string; button: string };
}) {
  const w = words[locale], ar = locale === "ar";
  const by = (id: Id) => cards.find((c) => c.id === id)!;
  const card = (id: Id, h: string, scene: ReactNode) => {
    const c = by(id);
    return (
      <article key={id} id={id} className="group relative flex lg:grow scroll-mt-28 flex-col overflow-hidden rounded-[14px] border border-line bg-surface transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-primary hover:shadow-[0_30px_70px_rgba(12,27,41,0.14)]">
        <div aria-hidden className={clsx("relative bg-[radial-gradient(90%_80%_at_50%_10%,rgba(11,181,140,0.13),transparent_75%)] lg:flex-1", h)}><div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">{scene}</div></div>
        <div className="relative flex flex-col gap-2.5 p-6 lg:p-7">
          <h3 className="flex items-start justify-between gap-4 font-display text-[22px] leading-7 font-semibold text-fg">
            <Link href={c.href} className="after:absolute after:-inset-y-[100vh] after:inset-x-0">{c.title}</Link>
            <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-muted transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent rtl:-scale-x-100" />
          </h3>
          <p className="text-[15px] leading-6 text-muted">{c.body}</p>
        </div>
      </article>
    );
  };
  return (
    <section aria-labelledby="bento-title" data-no-fx className="section-y bg-surface-2">
      <div className="container-x flex flex-col gap-12">
        <h2 id="bento-title" data-reveal className="h2 max-w-[760px] text-fg">{title}</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          <div data-reveal className="flex flex-col gap-5">{card("software", "min-h-[330px]", <SoftwareScene ar={ar} />)}{card("teams", "min-h-[320px]", <TeamsScene w={w} />)}</div>
          <div data-reveal className="flex flex-col gap-5">{card("ai", "min-h-[270px]", <AiScene w={w} ar={ar} />)}{card("cloud", "min-h-[320px]", <CloudScene w={w} icons={cloudIcons} />)}</div>
          <div data-reveal className="flex flex-col gap-5">
            {card("security", "min-h-[360px]", <SecurityScene w={w} />)}
            <div className="relative flex min-h-[320px] flex-col justify-between lg:grow gap-10 overflow-hidden rounded-[14px] bg-[#0C1B29] p-6 text-white lg:p-7">
              <span aria-hidden className="bento-aurora absolute inset-0" />
              <span aria-hidden className="relative grid size-14 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur"><Mark className="size-6" /></span>
              <div className="relative flex flex-col items-start gap-4">
                <h3 className="font-display text-[28px] leading-9 font-semibold text-white">{cta.title}</h3>
                <p className="text-[15px] leading-6 text-white/80">{cta.body}</p>
                <Button href="#scope" variant="light">{cta.button}</Button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-[13px] text-muted">{note}</p>
      </div>
    </section>
  );
}
