"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";
import { L, localeFromPath } from "@/lib/i18n";

const layers = ["06 Apps", "05 Security", "04 Agents", "03 Knowledge hub", "02 Models", "01 Infrastructure"];

const layersAr = ["06 التطبيقات", "05 الأمن", "04 الوكلاء", "03 مركز المعرفة", "02 النماذج", "01 البنية التحتية"];

const copy = {
  en: { tag: "BETO · PRIVATE AI CLOUD FOR ENTERPRISES", h1a: "Your own AI.", h1b: "Your rules.", lead: "A private AI cloud, hosted in the Gulf or on your own servers. Your data, your models, your keys.", note: "Hosted option runs on QSor, our GPU hosting partner in the Gulf.", chips: ["Private", "Sovereign", "Made for you"], book: "Book a briefing", talk: "Talk to Beto", avatar: "Beto, the private AI assistant avatar", stack: "Beto stack layers" },
  ar: { tag: "بيتو · سحابة ذكاء اصطناعي خاصة للمؤسسات", h1a: "ذكاؤك الاصطناعي الخاص.", h1b: "بقواعدك أنت.", lead: "سحابة ذكاء اصطناعي خاصة، مستضافة في الخليج أو على خوادمك. بياناتك ونماذجك ومفاتيحك.", note: "خيار الاستضافة يعمل على QSor، شريكنا لاستضافة وحدات معالجة الرسومات في الخليج.", chips: ["خاصة", "سيادية", "مصممة لك"], book: "احجز جلسة تعريفية", talk: "تحدث إلى بيتو", avatar: "بيتو، الصورة الرمزية لمساعد الذكاء الاصطناعي الخاص", stack: "طبقات منظومة بيتو" },
};

/** Always dark stage (both themes), white text. */
export function BetoHero() {
  const reduce = useReducedMotion();
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const t = copy[locale];
  const items = ar ? layersAr : layers;
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % layers.length), 2000);
    return () => clearInterval(t);
  }, [paused, reduce]);

  return (
    <section aria-labelledby="beto-hero" className={`relative overflow-hidden ${ar ? "bg-[radial-gradient(ellipse_60%_70%_at_28%_55%,#123a7a_0%,#0a1530_45%,var(--navy-900)_85%)]" : "bg-[radial-gradient(ellipse_60%_70%_at_72%_55%,#123a7a_0%,#0a1530_45%,var(--navy-900)_85%)]"}`}>
      <div className="container-x relative flex flex-col gap-12 pt-[130px] pb-16 lg:pt-[150px] xl:min-h-[880px] xl:flex-row xl:gap-10">
        <div className="flex flex-col justify-between gap-10 xl:w-[640px] xl:shrink-0">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <Image src="/img/logo-beto.webp" alt="" width={36} height={36} className="size-9 rounded-sm" />
              <span className="font-mono text-xs tracking-[0.16em] text-primary">{t.tag}</span>
            </div>
            <h1 id="beto-hero" className="h1 text-white">{t.h1a}<br /><span className="text-[#2FB7AE]">{t.h1b}</span></h1>
            <p className="lead max-w-[540px] text-[#F1EBDD]">{t.lead}</p>
            <p className="max-w-[540px] text-sm leading-[22px] text-white/70">{t.note}</p>
            <ul className="flex flex-wrap gap-2.5">
              {t.chips.map((c) => (
                <li key={c} className="rounded-sm border border-white/20 px-3.5 py-2 text-[13px] text-white transition-colors hover:border-primary">{c}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={L("/contact", locale)}>{t.book}</Button>
            <Button href="#knowledge" variant="ghost" icon="none">{t.talk}</Button>
          </div>
        </div>

        <div className={ar ? "relative flex flex-1 flex-col items-center justify-end xl:pe-[220px]" : "relative flex flex-1 flex-col items-center justify-end xl:pr-[220px]"}>
          <motion.div
            className="relative h-[380px] w-[285px] md:h-[560px] md:w-[420px]"
            animate={reduce ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image src="/img/beto-avatar.webp" alt={t.avatar} fill sizes="420px" className="object-contain" />
          </motion.div>
          <motion.div
            aria-hidden
            className="h-10 w-[300px] rounded-[50%] border-2 border-[#2FB7AE] md:w-[440px]"
            animate={reduce ? undefined : { boxShadow: ["0 0 40px rgba(47,183,174,0.4)", "0 0 80px rgba(47,183,174,0.75)", "0 0 40px rgba(47,183,174,0.4)"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ boxShadow: "0 0 60px rgba(47,183,174,0.6)" }}
          />
        </div>

        <ol
          aria-label={t.stack}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={ar ? "flex flex-col gap-1.5 sm:flex-row sm:flex-wrap xl:absolute xl:top-[300px] xl:left-[76px] xl:w-[200px] xl:flex-col" : "flex flex-col gap-1.5 sm:flex-row sm:flex-wrap xl:absolute xl:top-[300px] xl:right-[76px] xl:w-[200px] xl:flex-col"}
        >
          {items.map((l, i) => {
            const on = i === active;
            return (
              <li key={l}
                onMouseEnter={() => setActive(i)}
                aria-current={on ? "step" : undefined}
                className={clsx(
                  "rounded-sm border px-3 py-[9px] text-[13px] leading-4 transition-all duration-500",
                  on ? "border-primary bg-primary font-semibold text-on-primary" : "border-white/10 bg-navy-900/60 text-white/60",
                )}>
                {l}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
