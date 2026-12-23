"use client";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { localeFromPath } from "@/lib/i18n";
import { Building2, Landmark, HeartPulse, ShoppingBag, FileText, Briefcase, type LucideIcon } from "lucide-react";
import { Mark } from "@/components/brand";

type UseCase = {
  title: string; desc: string; label: string; icon: LucideIcon;
  ar: string; en: string; actions: [string, string, string];
};

const cases: UseCase[] = [
  { title: "Hotel concierge", desc: "Check in, room service, local tips", label: "HOTEL CONCIERGE", icon: Building2,
    ar: "مرحباً بك في فندقنا. هل لديك حجز؟", en: "Welcome to our hotel. Do you have a reservation?", actions: ["Check in", "Room service", "اسأل جويا"] },
  { title: "Banking queue", desc: "Tokens, counter routing and product advice", label: "BANKING QUEUE", icon: Landmark,
    ar: "أهلاً بك. كيف أقدر أساعدك اليوم؟", en: "Welcome. How can I help you today?", actions: ["Get a token", "Open account", "اسأل جويا"] },
  { title: "Hospital check in", desc: "Appointments, departments and wait times", label: "HOSPITAL CHECK IN", icon: HeartPulse,
    ar: "مرحباً. هل لديك موعد اليوم؟", en: "Hello. Do you have an appointment today?", actions: ["Check in", "Find a clinic", "اسأل جويا"] },
  { title: "Mall wayfinding", desc: "Stores, offers and directions on a live map", label: "MALL WAYFINDING", icon: ShoppingBag,
    ar: "أهلاً بك. عن أي متجر تبحث؟", en: "Welcome. Which store are you looking for?", actions: ["Find a store", "Today's offers", "اسأل جويا"] },
  { title: "Government services", desc: "Document checklists, forms and service guidance", label: "GOVERNMENT SERVICES", icon: FileText,
    ar: "مرحباً بك. أي خدمة تحتاج اليوم؟", en: "Welcome. Which service do you need today?", actions: ["Services", "Documents", "اسأل جويا"] },
  { title: "Expo & tradeshow", desc: "Booth greeter at GITEX and LEAP, with lead capture", label: "EXPO & TRADESHOW", icon: Briefcase,
    ar: "أهلاً بك في جناحنا. هل تحب عرضاً سريعاً؟", en: "Welcome to our booth. Would you like a quick demo?", actions: ["See demo", "Leave details", "اسأل جويا"] },
];

/** Arabic copy for each use case, same order as `cases`. */
const casesAr: { title: string; desc: string; label: string; actions: [string, string, string] }[] = [
  { title: "كونسيرج الفندق", desc: "تسجيل الوصول وخدمة الغرف ونصائح محلية", label: "كونسيرج الفندق", actions: ["تسجيل الوصول", "خدمة الغرف", "اسأل جويا"] },
  { title: "طابور البنك", desc: "أرقام الانتظار وتوجيه العملاء إلى الشبابيك ونصائح المنتجات", label: "طابور البنك", actions: ["احصل على رقم", "افتح حسابًا", "اسأل جويا"] },
  { title: "تسجيل الوصول في المستشفى", desc: "المواعيد والأقسام وأوقات الانتظار", label: "تسجيل الوصول في المستشفى", actions: ["تسجيل الوصول", "ابحث عن عيادة", "اسأل جويا"] },
  { title: "إرشاد المراكز التجارية", desc: "المتاجر والعروض والاتجاهات على خريطة مباشرة", label: "إرشاد المراكز التجارية", actions: ["ابحث عن متجر", "عروض اليوم", "اسأل جويا"] },
  { title: "الخدمات الحكومية", desc: "قوائم المستندات والنماذج وإرشادات الخدمات", label: "الخدمات الحكومية", actions: ["الخدمات", "المستندات", "اسأل جويا"] },
  { title: "المعارض والفعاليات", desc: "استقبال زوار الجناح في جيتكس وليب مع جمع بيانات العملاء المحتملين", label: "المعارض والفعاليات", actions: ["شاهد العرض", "اترك بياناتك", "اسأل جويا"] },
];

const copy = {
  en: { eyebrow: "[ JOYA ON EVERY FRONT DESK ]", h2: "One kiosk. Every front desk.", p: "Pick a use case to see Joya change her greeting, uniform and workflow live on the kiosk.", tabs: "Joya use cases", live: "LIVE", lobby: "Joya on a kiosk in a hotel lobby", screen: "Joya, the AI receptionist, on the kiosk screen" },
  ar: { eyebrow: "[ جويا في كل مكتب استقبال ]", h2: "كشك واحد. لكل مكتب استقبال.", p: "اختر حالة استخدام لترى جويا تغيّر تحيتها وزيها وسير عملها مباشرة على الكشك.", tabs: "حالات استخدام جويا", live: "مباشر", lobby: "جويا على كشك في ردهة فندق", screen: "جويا، موظفة الاستقبال بالذكاء الاصطناعي، على شاشة الكشك" },
};

/** Her uniform for each use case, same order as `cases`. */
const uniforms = ["hotel", "bank", "government", "mall", "government", "tradeshow"];

const isArabic = (s: string) => /[؀-ۿ]/.test(s);

/** Always a dark stage (both themes): the kiosk is a product shot. */
export function KioskUseCases() {
  const [active, setActive] = useState(0);
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const t = copy[locale];
  const list = ar ? cases.map((u, i) => ({ ...u, ...casesAr[i] })) : cases;
  const c = list[active];

  return (
    <section aria-labelledby="joya-kiosk" className="bg-[radial-gradient(ellipse_60%_70%_at_70%_50%,var(--navy-700)_0%,var(--navy-900)_70%)] py-24 lg:py-40">
      <div className="container-x flex flex-col items-center gap-16 lg:flex-row lg:gap-20">
        <div className="flex w-full flex-1 flex-col gap-10">
          <div data-reveal className="flex flex-col gap-5">
            <span className="font-mono text-xs tracking-[0.16em] text-[#0BB58C]">{t.eyebrow}</span>
            <h2 id="joya-kiosk" className="h2 text-white">{t.h2}</h2>
            <p className="max-w-[520px] text-[17px] leading-7 text-[#94a3b8]">
              {t.p}
            </p>
          </div>
          <div role="tablist" aria-label={t.tabs} aria-orientation="vertical" className="flex w-full max-w-[560px] flex-col border-t border-[var(--line)]">
            {list.map((u, i) => {
              const on = i === active;
              const Icon = u.icon;
              return (
                <button
                  key={u.title}
                  role="tab"
                  id={`uc-tab-${i}`}
                  aria-selected={on}
                  aria-controls="uc-panel"
                  onClick={() => setActive(i)}
                  className={clsx(
                    ar ? "flex items-center gap-4 border-b border-s-2 border-b-[var(--line)] px-4 py-5 text-start transition-colors duration-300" : "flex items-center gap-4 border-b border-l-2 border-b-[var(--line)] px-4 py-5 text-left transition-colors duration-300",
                    on ? (ar ? "border-s-[#0BB58C] bg-[#0BB58C]/10" : "border-l-[#0BB58C] bg-[#0BB58C]/10") : (ar ? "border-s-transparent hover:bg-white/[0.03]" : "border-l-transparent hover:bg-white/[0.03]"),
                  )}
                >
                  <Icon aria-hidden strokeWidth={1.7} className={clsx("size-[22px] shrink-0 transition-colors", on ? "text-[#0BB58C]" : "text-[#64748b]")} />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className={clsx("font-display text-lg leading-[22px] font-bold", on ? "text-white" : "text-[#cbd5e1]")}>{u.title}</span>
                    <span className={clsx("text-sm leading-[18px]", on ? "text-[#94a3b8]" : "text-[#64748b]")}>{u.desc}</span>
                  </span>
                  {on && <span className="font-mono text-[11px] text-[#0BB58C]">{t.live}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kiosk */}
        <div data-reveal className="flex w-full max-w-[440px] shrink-0 flex-col items-center">
          <div className="flex w-full max-w-[400px] flex-col rounded-sm border border-[var(--line-strong)] bg-[linear-gradient(180deg,#17252F_0%,#0A141C_100%)] p-4 shadow-[0_60px_120px_rgba(11,181,140,0.35)]">
            <div className="flex items-center justify-between px-1.5 pt-1 pb-3">
              <Mark className="size-4 text-white" />
              <span className="size-2 rounded-full bg-[#334155]" />
            </div>
            <div id="uc-panel" role="tabpanel" aria-labelledby={`uc-tab-${active}`} className="relative aspect-[368/600] w-full overflow-hidden rounded-sm">
              <Image src="/img/joya-kiosk-lobby.webp" alt={t.lobby} fill sizes="368px" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,24,36,0.25)_0%,rgba(8,24,36,0.1)_50%,rgba(5,7,13,0.55)_100%)]" />
              <div className="joya-sway absolute inset-x-0 top-[9%] h-full">
                <Image key={active} src={`/img/joya-gcc-${uniforms[active]}.webp`} alt={t.screen} fill sizes="368px" className="scenario-img object-contain object-top" />
              </div>
              <div className="relative flex justify-between p-4">
                <AnimatePresence mode="wait">
                  <motion.span key={c.label} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25 }}
                    className="rounded-sm bg-navy-900/50 px-2 py-[5px] font-mono text-[10px] leading-3 tracking-[0.12em] text-white">
                    {c.label}
                  </motion.span>
                </AnimatePresence>
                <span className="rounded-sm bg-navy-900/50 px-2 py-[5px] font-mono text-[10px] leading-3 text-white">AR | EN</span>
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-sm border border-white/15 bg-navy-900/80 p-3.5" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="flex flex-col gap-1.5">
                    <p lang="ar" dir="rtl" className="font-arabic text-[15px] leading-[18px] text-white">{c.ar}</p>
                    <p className="text-[13px] leading-4 text-[#E3EBEE]">{c.en}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="flex gap-2 px-1 pt-4 pb-1">
              {c.actions.map((a, i) => (
                <span key={a + i}
                  {...(isArabic(a) ? { lang: "ar", dir: "rtl" } : {})}
                  className={clsx(
                    "flex flex-1 items-center justify-center rounded-sm p-3 text-center text-[13px] leading-4",
                    i === 0 ? "bg-[#0BB58C] font-semibold text-[var(--navy-900)]" : "border border-[var(--line-strong)] text-[#e2e8f0]",
                    isArabic(a) && "font-arabic",
                  )}>
                  {a}
                </span>
              ))}
            </div>
          </div>
          <div aria-hidden className="h-[120px] w-[90px] border-x border-[var(--line-strong)] bg-[linear-gradient(180deg,#13212C_0%,#0A141C_100%)]" />
          <div aria-hidden className="h-3.5 w-[260px] rounded-sm border border-[var(--line-strong)] bg-[#13212C]" />
        </div>
      </div>
    </section>
  );
}
