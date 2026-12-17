"use client";
import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent, type FormEvent } from "react";
import { useRouter, usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronDown, Wrench, Users, Monitor, Briefcase } from "lucide-react";
import { Button } from "@/components/ui";
import { FormGuard } from "@/components/FormGuard";
import { submitLead } from "@/lib/lead";
import { practices } from "@/lib/site";
import { localeFromPath, L, arNames, type Locale } from "@/lib/i18n";

export type Intent = "project" | "partner" | "demo" | "careers";

const cards: { id: Intent; title: string; desc: string; Icon: typeof Wrench }[] = [
  { id: "project", title: "Start a project", desc: "Software, AI, cloud or security work for your organisation.", Icon: Wrench },
  { id: "partner", title: "Become a partner", desc: "Resell, refer or build with us across the GCC.", Icon: Users },
  { id: "demo", title: "Book a platform demo", desc: "See Joya, Business Brain or Beto live.", Icon: Monitor },
  { id: "careers", title: "Join the team", desc: "Engineering and consulting roles in Dubai and Riyadh.", Icon: Briefcase },
];

const titles: Record<Intent, string> = {
  project: "Tell us about your project",
  partner: "Tell us about your company",
  demo: "Book your platform demo",
  careers: "Looking to join us?",
};

const extra: Record<Exclude<Intent, "careers">, { label: string; options: string[] }> = {
  project: {
    label: "Budget range",
    options: [
      "Under AED 100K", "AED 100K to 500K", "AED 500K to 2M", "Above AED 2M",
      "Under SAR 100K", "SAR 100K to 500K", "SAR 500K to 2M", "Above SAR 2M",
      "Under USD 25K", "USD 25K to 150K", "USD 150K to 500K", "Above USD 500K",
      "Not sure yet",
    ],
  },
  partner: { label: "Partner type", options: ["Referral", "Reseller", "Strategic", "Not sure yet"] },
  demo: { label: "Platform", options: ["Joya", "Business Brain", "Beto", "All three"] },
};

const services = [...practices.map((p) => p.name), "A platform: Joya, Business Brain or Beto", "Something else"];

const countries = ["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain", "Other"];

const cardsAr: Record<Intent, { title: string; desc: string }> = {
  project: { title: "ابدأ مشروعًا", desc: "أعمال البرمجيات أو الذكاء الاصطناعي أو السحابة أو الأمن لمؤسستك." },
  partner: { title: "كن شريكًا", desc: "أعد البيع أو أحِل العملاء أو ابنِ معنا في أنحاء الخليج." },
  demo: { title: "احجز عرضًا للمنصة", desc: "شاهد جويا أو بزنس برين أو بيتو مباشرة." },
  careers: { title: "انضم إلى الفريق", desc: "وظائف هندسية واستشارية في دبي والرياض." },
};

const titlesAr: Record<Intent, string> = {
  project: "حدثنا عن مشروعك",
  partner: "حدثنا عن شركتك",
  demo: "احجز عرض المنصة",
  careers: "هل ترغب في الانضمام إلينا؟",
};

// Arabic labels for option values; the submitted value stays English for the CRM.
const optAr: Record<string, string> = {
  "Under AED 100K": "أقل من 100 ألف درهم", "AED 100K to 500K": "من 100 ألف إلى 500 ألف درهم", "AED 500K to 2M": "من 500 ألف إلى 2 مليون درهم", "Above AED 2M": "أكثر من 2 مليون درهم",
  "Under SAR 100K": "أقل من 100 ألف ريال", "SAR 100K to 500K": "من 100 ألف إلى 500 ألف ريال", "SAR 500K to 2M": "من 500 ألف إلى 2 مليون ريال", "Above SAR 2M": "أكثر من 2 مليون ريال",
  "Under USD 25K": "أقل من 25 ألف دولار", "USD 25K to 150K": "من 25 ألف إلى 150 ألف دولار", "USD 150K to 500K": "من 150 ألف إلى 500 ألف دولار", "Above USD 500K": "أكثر من 500 ألف دولار",
  "Not sure yet": "لم أحدد بعد", Referral: "إحالة", Reseller: "إعادة بيع", Strategic: "شراكة استراتيجية",
  Joya: "جويا", "Business Brain": "بزنس برين", Beto: "بيتو", "All three": "المنصات الثلاث",
  "A platform: Joya, Business Brain or Beto": "منصة: جويا أو بزنس برين أو بيتو", "Something else": "شيء آخر",
  "United Arab Emirates": "الإمارات العربية المتحدة", "Saudi Arabia": "المملكة العربية السعودية", Qatar: "قطر", Kuwait: "الكويت", Oman: "عُمان", Bahrain: "البحرين", Other: "أخرى",
  ...Object.fromEntries(practices.map((p) => [p.name, arNames[p.id]])),
};

const tx = {
  en: {
    group: "What would you like to do?", budget: "Budget range", partnerType: "Partner type", platform: "Platform",
    careersBody: "We hire engineers and consultants in Dubai and Riyadh. See every open role and apply in minutes.", roles: "View open roles",
    name: "Full name", namePh: "Your name", email: "Work email", phone: "Phone (optional)", phonePh: "Include your country code",
    service: "Service", country: "Country", message: "What do you need?", messagePh: "A few lines about your goals and timeline",
    sending: "Sending", send: "Send message",
    eName: "Please enter your name.", eEmail: "Please enter your work email.", eEmailBad: "Please enter a valid email address.", eMsg: "Please write at least a few words.",
  },
  ar: {
    group: "ماذا تود أن تفعل؟", budget: "نطاق الميزانية", partnerType: "نوع الشراكة", platform: "المنصة",
    careersBody: "نوظف مهندسين ومستشارين في دبي والرياض. اطلع على جميع الوظائف المتاحة وقدّم خلال دقائق.", roles: "عرض الوظائف المتاحة",
    name: "الاسم الكامل", namePh: "اسمك", email: "البريد الإلكتروني للعمل", phone: "الهاتف (اختياري)", phonePh: "أضف رمز الدولة",
    service: "الخدمة", country: "الدولة", message: "ما الذي تحتاجه؟", messagePh: "بضعة أسطر عن أهدافك وجدولك الزمني",
    sending: "جارٍ الإرسال", send: "أرسل الرسالة",
    eName: "يرجى إدخال اسمك.", eEmail: "يرجى إدخال بريدك الإلكتروني للعمل.", eEmailBad: "يرجى إدخال بريد إلكتروني صحيح.", eMsg: "يرجى كتابة بضع كلمات على الأقل.",
  },
};

const field = "w-full rounded-sm border bg-bg px-4 py-3.5 text-[15px] leading-[18px] text-fg placeholder:text-subtle transition-colors focus:border-primary focus:outline-none";
const labelCls = "text-[13px] leading-4 text-muted";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(fd: FormData, locale: Locale = "en"): Errors {
  const t = tx[locale];
  const e: Errors = {};
  if (!String(fd.get("name") ?? "").trim()) e.name = t.eName;
  const email = String(fd.get("email") ?? "").trim();
  if (!email) e.email = t.eEmail;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t.eEmailBad;
  if (String(fd.get("message") ?? "").trim().length < 10) e.message = t.eMsg;
  return e;
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return <p id={id} className="min-h-4 text-xs leading-4 text-danger" aria-live="polite">{msg}</p>;
}

export function ContactForm({ initial, aside }: { initial: Intent; aside: ReactNode }) {
  const [intent, setIntent] = useState<Intent>(initial);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("intent") as Intent | null;
    if (q && q in titles) setIntent(q);
  }, []);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const router = useRouter();
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const t = tx[locale];
  const titleOf = (i: Intent) => (ar ? titlesAr[i] : titles[i]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = cards.length;
    let next = -1;
    if (e.key === (ar ? "ArrowLeft" : "ArrowRight") || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === (ar ? "ArrowRight" : "ArrowLeft") || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setIntent(cards[next].id);
    refs.current[next]?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(new FormData(form), locale);
    setErrors(errs);
    setFailure(null);
    const first = Object.keys(errs)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (!form.reportValidity()) return;
    setBusy(true);
    const err = await submitLead(form, intent);
    if (err) { setFailure(ar ? "تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى." : err); setBusy(false); return; }
    router.push(L("/thank-you", locale));
  };

  const onBlur = (e: React.FocusEvent<HTMLFormElement>) => {
    const name = (e.target as unknown as HTMLInputElement).name as keyof Errors;
    if (!["name", "email", "message"].includes(name) || !errors[name]) return;
    const errs = validate(new FormData(e.currentTarget), locale);
    setErrors((p) => ({ ...p, [name]: errs[name] }));
  };

  const inputProps = (name: keyof Errors) => ({
    id: `f-${name}`, name, required: true, "aria-required": true as const,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": `f-${name}-err`,
    className: clsx(field, errors[name] ? "border-danger" : "border-line-strong"),
  });

  return (
    <div className="container-x flex flex-col gap-12">
      <div role="radiogroup" aria-label={t.group} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ id, title: titleEn, desc: descEn, Icon }, i) => {
          const title = ar ? cardsAr[id].title : titleEn;
          const desc = ar ? cardsAr[id].desc : descEn;
          const on = intent === id;
          return (
            <button
              key={id}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setIntent(id)}
              onKeyDown={(e) => onKey(e, i)}
              data-reveal
              className={clsx(
                ar ? "group flex flex-col gap-4 rounded-sm border p-6 text-start transition-colors duration-300 lg:p-7" : "group flex flex-col gap-4 rounded-sm border p-6 text-left transition-colors duration-300 lg:p-7",
                on ? "border-primary bg-primary/[0.08]" : "border-line-strong hover:border-primary",
              )}
            >
              <Icon aria-hidden strokeWidth={1.6} className="size-[26px] text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="font-display text-xl font-bold leading-6 text-fg">{title}</span>
              <span className="text-sm leading-[22px] text-muted">{desc}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div data-reveal className="rounded-sm border border-line-strong bg-surface p-6 md:p-10">
          {intent === "careers" ? (
            <div className="flex flex-col items-start gap-5">
              <h2 className="font-display text-2xl font-medium leading-[30px] text-fg">{titleOf("careers")}</h2>
              <p className="max-w-[460px] text-base leading-[26px] text-muted">{t.careersBody}</p>
              <Button href={L("/careers", locale)}>{t.roles}</Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} aria-busy={busy} onBlur={onBlur} className="relative flex flex-col gap-4" aria-labelledby="form-title">
              <h2 id="form-title" className="pb-2 font-display text-2xl font-medium leading-[30px] text-fg">{titleOf(intent)}</h2>
              <input type="hidden" name="intent" value={intent} />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="f-name" className={labelCls}>{t.name}</label>
                  <input type="text" autoComplete="name" placeholder={t.namePh} {...inputProps("name")} />
                  <Err id="f-name-err" msg={errors.name} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="f-email" className={labelCls}>{t.email}</label>
                  <input type="email" autoComplete="email" placeholder="name@company.ae" {...inputProps("email")} />
                  <Err id="f-email-err" msg={errors.email} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="f-phone" className={labelCls}>{t.phone}</label>
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder={t.phonePh} className={clsx(field, "border-line-strong")} />
                </div>
                <Select key={`svc-${intent}`} id="f-service" name="service" label={t.service} options={services} locale={locale} defaultValue={intent === "demo" ? services[5] : undefined} />
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <Select id="f-country" name="country" label={t.country} options={countries} locale={locale} />
                <Select key={intent} id="f-extra" name={intent === "project" ? "budget" : intent === "partner" ? "partnerType" : "platform"}
                  label={ar ? t[intent === "project" ? "budget" : intent === "partner" ? "partnerType" : "platform"] : extra[intent].label} options={extra[intent].options} locale={locale} defaultValue={intent === "project" ? "Not sure yet" : undefined} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="f-message" className={labelCls}>{t.message}</label>
                <textarea rows={5} placeholder={t.messagePh} {...inputProps("message")} className={clsx(inputProps("message").className, "min-h-[120px] resize-y")} />
                <Err id="f-message-err" msg={errors.message} />
              </div>
              <FormGuard id="contact-consent" />
              {failure && <p role="alert" className="rounded-sm border border-danger px-4 py-3 text-sm text-danger">{failure}</p>}
              <div className="flex justify-end pt-2">
                <Button type="submit">{busy ? t.sending : t.send}</Button>
              </div>
            </form>
          )}
        </div>
        {aside}
      </div>
    </div>
  );
}

function Select({ id, name, label, options, defaultValue, locale = "en" }: { id: string; name: string; label: string; options: string[]; defaultValue?: string; locale?: Locale }) {
  const ar = locale === "ar";
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelCls}>{label}</label>
      <div className="relative">
        <select id={id} name={name} defaultValue={defaultValue ?? options[0]} className={clsx(field, ar ? "appearance-none border-line-strong pe-10" : "appearance-none border-line-strong pr-10")}>
          {options.map((o) => (ar ? <option key={o} value={o}>{optAr[o] ?? o}</option> : <option key={o}>{o}</option>))}
        </select>
        <ChevronDown aria-hidden className={ar ? "pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted" : "pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"} />
      </div>
    </div>
  );
}
