"use client";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui";
import { FormGuard } from "@/components/FormGuard";
import { submitLead } from "@/lib/lead";
import { practices } from "@/lib/site";
import { L, localeFromPath, tr } from "@/lib/i18n";

type Errors = Partial<Record<"name" | "company" | "email" | "service", string>>;

const budgets = [
  "Under AED 100K", "AED 100K to 500K", "AED 500K to 2M", "Above AED 2M",
  "Under SAR 100K", "SAR 100K to 500K", "SAR 500K to 2M", "Above SAR 2M",
  "Under USD 25K", "USD 25K to 150K", "USD 150K to 500K", "Above USD 500K",
  "Not sure yet",
];

const budgetsAr: Record<string, string> = {
  "Under AED 100K": "أقل من 100 ألف درهم", "AED 100K to 500K": "من 100 ألف إلى 500 ألف درهم", "AED 500K to 2M": "من 500 ألف إلى 2 مليون درهم", "Above AED 2M": "أكثر من 2 مليون درهم",
  "Under SAR 100K": "أقل من 100 ألف ريال", "SAR 100K to 500K": "من 100 ألف إلى 500 ألف ريال", "SAR 500K to 2M": "من 500 ألف إلى 2 مليون ريال", "Above SAR 2M": "أكثر من 2 مليون ريال",
  "Under USD 25K": "أقل من 25 ألف دولار", "USD 25K to 150K": "من 25 ألف إلى 150 ألف دولار", "USD 150K to 500K": "من 150 ألف إلى 500 ألف دولار", "Above USD 500K": "أكثر من 500 ألف دولار",
  "Not sure yet": "لم أحدد بعد",
};

const t = {
  en: {
    errName: "Please enter your name.", errCompany: "Please enter your company.", errEmail: "Please enter a valid work email.", errService: "Please choose a service.",
    name: "Full name", namePh: "Your name", company: "Company", companyPh: "Company name", email: "Work email", phone: "Phone (optional)", phonePh: "Include your country code",
    service: "Service", platform: "A platform: Joya, Business Brain or Beto", other: "Something else", budget: "Budget", sending: "Sending", submit: "Request a proposal",
  },
  ar: {
    errName: "يرجى إدخال اسمك.", errCompany: "يرجى إدخال اسم شركتك.", errEmail: "يرجى إدخال بريد عمل صحيح.", errService: "يرجى اختيار خدمة.",
    name: "الاسم الكامل", namePh: "اسمك", company: "الشركة", companyPh: "اسم الشركة", email: "البريد الإلكتروني للعمل", phone: "الهاتف (اختياري)", phonePh: "أضف رمز الدولة",
    service: "الخدمة", platform: "منصة: جويا أو بزنس برين أو بيتو", other: "شيء آخر", budget: "الميزانية", sending: "جارٍ الإرسال", submit: "اطلب عرضًا",
  },
};

const field =
  "h-12 w-full rounded-sm border border-white/15 bg-white/5 px-4 font-sans text-[15px] text-white placeholder:text-white/60 outline-none transition-colors focus:border-[#0BB58C] aria-[invalid=true]:border-[#f87171]";

export function ScopeForm() {
  const router = useRouter();
  const locale = localeFromPath(usePathname() || "/");
  const ar = locale === "ar";
  const c = t[locale];
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const next: Errors = {};
    if (!String(d.get("name") || "").trim()) next.name = c.errName;
    if (!String(d.get("company") || "").trim()) next.company = c.errCompany;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") || ""))) next.email = c.errEmail;
    if (!d.get("service")) next.service = c.errService;
    setErrors(next);
    setFailure(null);
    if (Object.keys(next).length) {
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    if (!form.reportValidity()) return;
    setBusy(true);
    const err = await submitLead(form, "project");
    if (err) { setFailure(err); setBusy(false); return; }
    router.push(L("/thank-you", locale));
  };

  const err = (k: keyof Errors) =>
    errors[k] ? <p id={`scope-${k}-err`} className="text-[13px] text-[#fca5a5]">{errors[k]}</p> : null;
  const a11y = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `scope-${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} data-reveal aria-busy={busy} className="relative flex w-full flex-col gap-5 rounded-sm border border-white/12 bg-navy-700 p-6 md:p-8 lg:max-w-[520px]">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-name" className="text-[13px] text-white/80">{c.name}</label>
          <input id="scope-name" name="name" autoComplete="name" placeholder={c.namePh} className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-company" className="text-[13px] text-white/80">{c.company}</label>
          <input id="scope-company" name="company" autoComplete="organization" placeholder={c.companyPh} className={field} {...a11y("company")} />
          {err("company")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-email" className="text-[13px] text-white/80">{c.email}</label>
          <input id="scope-email" name="email" type="email" autoComplete="email" placeholder="name@company.ae" dir={ar ? "ltr" : undefined} className={ar ? `${field} text-end` : field} {...a11y("email")} />
          {err("email")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-phone" className="text-[13px] text-white/80">{c.phone}</label>
          <input id="scope-phone" name="phone" type="tel" autoComplete="tel" placeholder={c.phonePh} className={field} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-service" className="text-[13px] text-white/80">{c.service}</label>
          <div className="relative">
            <select id="scope-service" name="service" defaultValue={practices[0].name} className={ar ? `${field} appearance-none pe-10 [&>option]:bg-navy-900` : `${field} appearance-none pr-10 [&>option]:bg-navy-900`} {...a11y("service")}>
              {practices.map((p) => (ar ? <option key={p.id} value={p.name}>{tr(p.id, "ar")}</option> : <option key={p.id}>{p.name}</option>))}
              {ar ? <option value="A platform: Joya, Business Brain or Beto">{c.platform}</option> : <option>A platform: Joya, Business Brain or Beto</option>}
              {ar ? <option value="Something else">{c.other}</option> : <option>Something else</option>}
            </select>
            <ChevronDown aria-hidden className={ar ? "pointer-events-none absolute top-1/2 end-4 size-4 -translate-y-1/2 text-white/70" : "pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-white/70"} />
          </div>
          {err("service")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-budget" className="text-[13px] text-white/80">{c.budget}</label>
          <div className="relative">
            <select id="scope-budget" name="budget" defaultValue="Not sure yet" className={ar ? `${field} appearance-none pe-10 [&>option]:bg-navy-900` : `${field} appearance-none pr-10 [&>option]:bg-navy-900`}>
              {budgets.map((b) => (ar ? <option key={b} value={b}>{budgetsAr[b]}</option> : <option key={b}>{b}</option>))}
            </select>
            <ChevronDown aria-hidden className={ar ? "pointer-events-none absolute top-1/2 end-4 size-4 -translate-y-1/2 text-white/70" : "pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-white/70"} />
          </div>
        </div>
      </div>
      <FormGuard id="scope-consent" dark />
      {failure && <p role="alert" className="rounded-sm border border-[#f87171] px-4 py-3 text-sm text-[#fecaca]">{failure}</p>}
      <Button type="submit" className="w-full" icon="up">{busy ? c.sending : c.submit}</Button>
    </form>
  );
}
