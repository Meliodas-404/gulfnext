"use client";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Minus, Plus, ChevronDown, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { FormGuard } from "@/components/FormGuard";
import { submitLead } from "@/lib/lead";
import { L, localeFromPath } from "@/lib/i18n";

const useLocale = () => localeFromPath(usePathname() || "/");

/* ───────── Conversation demo: bubbles reveal in sequence on scroll ───────── */
const msgs = [
  { me: true, ar: true, text: "وين المكتب الرئيسي حقكم؟" },
  { me: false, ar: true, text: "مكتبنا الرئيسي في دبي." },
  { me: true, ar: false, text: "Do you also work with clients in Saudi Arabia?" },
  { me: false, ar: false, text: "Yes, we work with clients across Saudi Arabia. Would you like me to book a meeting?" },
];

/** Arabic page: the English lines are translated, the Arabic lines stay as they are. */
const msgsAr = [
  msgs[0],
  msgs[1],
  { me: true, ar: true, text: "هل تعملون أيضًا مع عملاء في المملكة العربية السعودية؟" },
  { me: false, ar: true, text: "نعم، نعمل مع عملاء في مختلف أنحاء المملكة العربية السعودية. هل تود أن أحجز لك اجتماعًا؟" },
];

export function ConversationChat() {
  const reduce = useReducedMotion();
  const ar = useLocale() === "ar";
  return (
    <motion.div
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ show: { transition: { staggerChildren: 0.7, delayChildren: 0.2 } } }}
      className="flex w-full flex-col gap-3.5 rounded-sm border border-line-strong bg-bg p-5 md:p-7 lg:w-[560px] lg:shrink-0"
      aria-label={ar ? "محادثة ثنائية اللغة مع جويا" : "Bilingual conversation with Joya"}
    >
      <div className="flex justify-between border-b border-line pb-3.5">
        <div className="flex items-center gap-2.5">
          <Image src="/img/joya-device-icon.webp" alt="" width={28} height={28} className="size-7 object-contain" />
          <span className="font-display text-[15px] font-bold text-fg">{ar ? "جويا" : "Joya"}</span>
        </div>
        <span className="flex items-center gap-1.5 text-[13px] text-success">
          <span className="size-1.5 animate-pulse rounded-full bg-success" />{ar ? "متصلة الآن" : "Online now"}
        </span>
      </div>
      {(ar ? msgsAr : msgs).map((m, i) => (
        <motion.div
          key={i}
          variants={{ hidden: { opacity: 0, y: 14, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
          className={clsx("flex", m.me && "justify-end")}
        >
          <p
            {...(m.ar ? { lang: "ar", dir: "rtl" } : {})}
            className={clsx(
              "max-w-[420px] rounded-sm px-4 py-3 text-[15px]",
              m.me ? "bg-primary text-on-primary" : "bg-surface-2 text-fg",
              m.ar ? "font-arabic leading-[22px]" : "leading-[22px]",
            )}
          >
            {m.text}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ───────── FAQ accordion ───────── */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const ar = useLocale() === "ar";
  return (
    <ul className="flex flex-1 flex-col border-t border-line">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} data-reveal className="border-b border-line">
            <h3>
              <button
                id={`faq-q-${i}`}
                aria-expanded={on}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className={ar ? "group flex w-full items-center justify-between gap-6 py-[26px] text-start" : "group flex w-full items-center justify-between gap-6 py-[26px] text-left"}
              >
                <span className="font-display text-[19px] leading-6 font-bold text-fg transition-colors group-hover:text-accent">{f.q}</span>
                {on ? <Minus aria-hidden className="size-[18px] shrink-0 text-primary" /> : <Plus aria-hidden className="size-[18px] shrink-0 text-muted" />}
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}
              className={clsx("grid transition-[grid-template-rows] duration-400 ease-out", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="pb-[26px] text-[15px] leading-6 text-muted">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────── Demo form ───────── */
const field = "w-full rounded-sm border border-line-strong bg-surface px-4 py-3.5 text-[15px] text-fg placeholder:text-subtle outline-none transition-colors focus:border-primary";

const formCopy = {
  en: { name: "Full name", namePh: "Your name", company: "Company", companyPh: "Company name", email: "Work email", useCase: "Use case", sending: "Sending", submit: "Book my live demo" },
  ar: { name: "الاسم الكامل", namePh: "اسمك", company: "الشركة", companyPh: "اسم الشركة", email: "البريد الإلكتروني للعمل", useCase: "حالة الاستخدام", sending: "جارٍ الإرسال", submit: "احجز عرضي المباشر" },
};

export function DemoForm({ useCases }: { useCases: string[] }) {
  const router = useRouter();
  const locale = useLocale();
  const ar = locale === "ar";
  const t = formCopy[locale];
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const err = await submitLead(e.currentTarget, "demo");
    setBusy(false);
    if (err) setError(err);
    else router.push(L("/thank-you", locale));
  };
  return (
    <form onSubmit={onSubmit} aria-busy={busy} data-reveal className="flex w-full flex-col gap-3.5 rounded-sm border border-line-strong bg-bg p-6 md:p-8 lg:w-[520px] lg:shrink-0">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:gap-3">
        <label className="flex flex-1 flex-col gap-2 text-[13px] text-muted">{t.name}
          <input name="name" required autoComplete="name" placeholder={t.namePh} className={field} />
        </label>
        <label className="flex flex-1 flex-col gap-2 text-[13px] text-muted">{t.company}
          <input name="company" required autoComplete="organization" placeholder={t.companyPh} className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-[13px] text-muted">{t.email}
        <input name="email" type="email" required autoComplete="email" placeholder="name@company.ae" dir={ar ? "ltr" : undefined} className={ar ? clsx(field, "text-end") : field} />
      </label>
      <label className="flex flex-col gap-2 text-[13px] text-muted">{t.useCase}
        <span className="relative">
          <select name="useCase" className={clsx(field, ar ? "appearance-none pe-10" : "appearance-none pr-10")} defaultValue={useCases[0]}>
            {useCases.map((u) => <option key={u}>{u}</option>)}
          </select>
          <ChevronDown aria-hidden className={ar ? "pointer-events-none absolute top-1/2 end-4 size-4 -translate-y-1/2 text-muted" : "pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"} />
        </span>
      </label>
      <FormGuard id="joya-consent" />
      {error && <p role="alert" className="text-sm text-[#B42318]">{error}</p>}
      <button type="submit" disabled={busy} className="group disabled:opacity-60 flex items-center justify-center gap-2 rounded-sm bg-primary p-4 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">
        {busy ? t.sending : t.submit}
        <ArrowUpRight aria-hidden className={ar ? "size-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" : "size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"} />
      </button>
    </form>
  );
}
