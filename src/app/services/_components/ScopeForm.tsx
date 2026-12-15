"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui";

type Errors = Partial<Record<"name" | "company" | "email" | "service", string>>;

const field =
  "h-12 w-full rounded-sm border border-white/15 bg-white/5 px-4 font-sans text-[15px] text-white placeholder:text-white/50 outline-none transition-colors focus:border-primary aria-[invalid=true]:border-[#f87171]";

export function ScopeForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(d.get("name") || "").trim()) next.name = "Please enter your name.";
    if (!String(d.get("company") || "").trim()) next.company = "Please enter your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") || ""))) next.email = "Please enter a valid work email.";
    if (!d.get("service")) next.service = "Please choose a service.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    router.push("/thank-you");
  };

  const err = (k: keyof Errors) =>
    errors[k] ? <p id={`scope-${k}-err`} className="text-[13px] text-[#fca5a5]">{errors[k]}</p> : null;
  const a11y = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `scope-${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} data-reveal className="flex w-full flex-col gap-5 rounded-sm border border-white/12 bg-[#05070dcc] p-6 backdrop-blur md:p-8 lg:max-w-[520px]">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-name" className="text-[13px] text-white/70">Full name</label>
          <input id="scope-name" name="name" autoComplete="name" placeholder="Your name" className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="scope-company" className="text-[13px] text-white/70">Company</label>
          <input id="scope-company" name="company" autoComplete="organization" placeholder="Company name" className={field} {...a11y("company")} />
          {err("company")}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="scope-email" className="text-[13px] text-white/70">Work email</label>
        <input id="scope-email" name="email" type="email" autoComplete="email" placeholder="name@company.ae" className={field} {...a11y("email")} />
        {err("email")}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="scope-service" className="text-[13px] text-white/70">Service</label>
        <div className="relative">
          <select id="scope-service" name="service" defaultValue="ai" className={`${field} appearance-none pr-10 [&>option]:bg-[#05070d]`} {...a11y("service")}>
            <option value="software">Software development</option>
            <option value="ai">AI &amp; automation</option>
            <option value="cloud">Cloud solutions</option>
            <option value="security">Cybersecurity</option>
            <option value="other">Not sure yet</option>
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-white/70" />
        </div>
        {err("service")}
      </div>
      <Button type="submit" className="w-full" icon="up">Request a proposal</Button>
      <p className="text-xs text-white/60">By submitting you agree to our privacy policy (UAE and KSA PDPL).</p>
    </form>
  );
}
