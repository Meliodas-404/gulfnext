"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";
import { L, localeFromPath } from "@/lib/i18n";

const bubble = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
});

const t = {
  en: {
    bg: "Joya, the AI receptionist, greeting travellers in a Gulf airport terminal",
    fig: "Joya, the AI receptionist, a digital human in a blue uniform",
    tag: "JOYA · AI RECEPTIONIST FOR THE GCC",
    h1: "Your AI receptionist.",
    lead: "Greets visitors, answers from your knowledge and manages your queue. Arabic and English, 24/7.",
    demo: "Book a live demo",
    watch: "Watch Joya talk",
    chips: ["● ARABIC + ENGLISH", "● VOICE + TOUCH", "● KIOSK OR SCREEN"],
    chatLabel: "Sample conversation with Joya",
    visitor: "● VISITOR · 12:04",
    joya: "● JOYA",
    reply: "Gate B, a 4 minute walk to your left. Shall I show the map?",
  },
  ar: {
    bg: "جويا، موظفة الاستقبال بالذكاء الاصطناعي، ترحب بالمسافرين في صالة مطار خليجي",
    fig: "جويا، موظفة الاستقبال بالذكاء الاصطناعي، إنسان رقمي بزي أزرق",
    tag: "جويا · موظفة استقبال بالذكاء الاصطناعي لدول الخليج",
    h1: "موظفة استقبالك الذكية.",
    lead: "ترحب بالزوار، وتجيب من معرفتك، وتدير طابور الانتظار. بالعربية والإنجليزية، على مدار الساعة.",
    demo: "احجز عرضًا مباشرًا",
    watch: "شاهد جويا تتحدث",
    chips: ["● العربية + الإنجليزية", "● صوت + لمس", "● كشك أو شاشة"],
    chatLabel: "محادثة نموذجية مع جويا",
    visitor: "● زائر · 12:04",
    joya: "● جويا",
    reply: "البوابة B، على بعد 4 دقائق سيرًا إلى يسارك. هل أعرض لك الخريطة؟",
  },
};

export function JoyaHero() {
  const reduce = useReducedMotion();
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const c = t[locale];
  return (
    <section aria-labelledby="joya-hero" className="p-3">
      <div className="relative flex min-h-[calc(100svh-24px)] overflow-hidden rounded-sm bg-navy-900 lg:min-h-[876px]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <div data-parallax="0.15" className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/img/joya-hero-airport.webp" alt={c.bg} fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className={`absolute inset-0 ${ar ? "bg-[linear-gradient(270deg,rgba(5,7,13,0.96)_0%,rgba(5,7,13,0.75)_40%,rgba(5,7,13,0.1)_70%)]" : "bg-[linear-gradient(90deg,rgba(5,7,13,0.96)_0%,rgba(5,7,13,0.75)_40%,rgba(5,7,13,0.1)_70%)]"} max-lg:bg-[linear-gradient(180deg,rgba(5,7,13,0.9)_0%,rgba(5,7,13,0.75)_55%,rgba(5,7,13,0.95)_100%)]`} />
        </div>

        {/* Joya figure */}
        <motion.div
          className={`absolute top-[110px] ${ar ? "left-[150px]" : "right-[150px]"} hidden h-[770px] w-[430px] lg:block`}
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/img/joya-gov-blue.webp" alt={c.fig} fill sizes="430px" className="object-cover" />
        </motion.div>

        <div className="relative flex w-full flex-col justify-between gap-12 px-5 pt-[130px] pb-10 md:px-10 lg:w-[720px] lg:px-16 lg:pt-[150px] lg:pb-14">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <Image src="/img/logo-joya.webp" alt="" width={36} height={36} className="size-9 rounded-full" />
              <span className="font-mono text-xs tracking-[0.16em] text-primary">{c.tag}</span>
            </div>
            <h1 id="joya-hero" className="h1 text-white">{c.h1}</h1>
            <p className="lead max-w-[560px] text-[#F1EBDD]">
              {c.lead}
            </p>
          </div>

          {/* Live chat card (mobile: inline) */}
          <ChatCard className="lg:hidden" c={c} />

          <div className="flex flex-col gap-7">
            <div className="flex flex-wrap gap-3">
              <Button href={L("/contact", locale)}>{c.demo}</Button>
              <Button href="#conversation" variant="ghost" icon="none">
                <span className="inline-flex items-center gap-2.5"><Play aria-hidden className="size-3.5 fill-white" />{c.watch}</span>
              </Button>
            </div>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs tracking-[0.1em] text-white/60">
              {c.chips.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>

        <ChatCard className={`absolute top-[560px] ${ar ? "left-[56px]" : "right-[56px]"} hidden w-[320px] lg:flex`} c={c} />
      </div>
    </section>
  );
}

function ChatCard({ className = "", c }: { className?: string; c: (typeof t)["en" | "ar"] }) {
  return (
    <div className={`flex flex-col gap-2.5 rounded-sm border border-white/15 bg-navy-900/80 p-[18px] backdrop-blur-sm ${className}`} aria-label={c.chatLabel}>
      <motion.span {...bubble(0.6)} className="font-mono text-[11px] tracking-[0.14em] text-primary">{c.visitor}</motion.span>
      <motion.p {...bubble(0.9)} lang="ar" dir="rtl" className="font-arabic text-[15px] leading-[18px] text-white">
        أين بوابة الرحلات الدولية؟
      </motion.p>
      <motion.div {...bubble(1.4)} className="h-px bg-white/10" />
      <motion.span {...bubble(1.6)} className="font-mono text-[11px] tracking-[0.14em] text-primary">{c.joya}</motion.span>
      <motion.p {...bubble(2)} className="text-sm leading-[21px] text-[#F1EBDD]">
        {c.reply}
      </motion.p>
    </div>
  );
}
