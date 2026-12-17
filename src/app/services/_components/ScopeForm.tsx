"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui";
import { FormGuard } from "@/components/FormGuard";
import { submitLead } from "@/lib/lead";
import { practices } from "@/lib/site";

type Errors = Partial<Record<"name" | "company" | "email" | "service", string>>;

const budgets = [
  "Under AED 100K", "AED 100K to 500K", "AED 500K to 2M", "Above AED 2M",
  "Under SAR 100K", "SAR 100K to 500K", "SAR 500K to 2M", "Above SAR 2M",
  "Under USD 25K", "USD 25K to 150K", "USD 150K to 500K", "Above USD 500K",
  "Not sure yet",
];

const field =
  "h-12 w-full rounded-sm border border-white/15 bg-white/5 px-4 font-sans text-[15px] text-white placeholder:text-white/60 outline-none transition-colors focus:border-[#2FB7AE] aria-[invalid=true]:border-[#f87171]";

export function ScopeForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const next: Errors = {};
    if (!String(d.get("name") || "").trim()) next.name = "Please enter your name.";
    if (!String(d.get("company") || "").trim()) next.company = "Please enter your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") || ""))) next.email = "Please enter a valid work email.";
    if (!d.get("service")) next.service = "Please choose a service.";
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
    router.push("/thank-you");
  };

  const err = (k: keyof Errors) =>
    errors[k] ? <p id={`scope-${k}-err`} className="text-[13px] text-[#fca5a5]">{errors[k]}</p> : null;
  const a11y = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `scope-${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} data-reveal aria-busy={busy} className="relative flex w-full flex-col gap-5 rounded-sm border border-white/12 bg-navy-700 p-6 md:p-8 lg:max-w-[520px]">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-name" className="text-[13px] text-white/80">Full name</label>
          <input id="scope-name" name="name" autoComplete="name" placeholder="Your name" className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-company" className="text-[13px] text-white/80">Company</label>
          <input id="scope-company" name="company" autoComplete="organization" placeholder="Company name" className={field} {...a11y("company")} />
          {err("company")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-email" className="text-[13px] text-white/80">Work email</label>
          <input id="scope-email" name="email" type="email" autoComplete="email" placeholder="name@company.ae" className={field} {...a11y("email")} />
          {err("email")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-phone" className="text-[13px] text-white/80">Phone (optional)</label>
          <input id="scope-phone" name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" className={field} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-service" className="text-[13px] text-white/80">Service</label>
          <div className="relative">
            <select id="scope-service" name="service" defaultValue={practices[0].name} className={`${field} appearance-none pr-10 [&>option]:bg-navy-900`} {...a11y("service")}>
              {practices.map((p) => <option key={p.id}>{p.name}</option>)}
              <option>A platform: Joya, Business Brain or Beto</option>
              <option>Something else</option>
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-white/70" />
          </div>
          {err("service")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-budget" className="text-[13px] text-white/80">Budget</label>
          <div className="relative">
            <select id="scope-budget" name="budget" defaultValue="Not sure yet" className={`${field} appearance-none pr-10 [&>option]:bg-navy-900`}>
              {budgets.map((b) => <option key={b}>{b}</option>)}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-white/70" />
          </div>
        </div>
      </div>
      <FormGuard id="scope-consent" dark />
      {failure && <p role="alert" className="rounded-sm border border-[#f87171] px-4 py-3 text-sm text-[#fecaca]">{failure}</p>}
      <Button type="submit" className="w-full" icon="up">{busy ? "Sending" : "Request a proposal"}</Button>
    </form>
  );
}
