"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui";
import { FormGuard } from "@/components/FormGuard";
import { submitLead } from "@/lib/lead";
import { practices, site } from "@/lib/site";

const field = "w-full rounded-sm border border-white/20 bg-white/10 px-3.5 py-3 text-[15px] text-white placeholder:text-white/55 focus:border-[#2FB7AE] focus:outline-none";
const label = "text-[13px] font-medium text-white/85";

/** Closing CTA form on the home page: name, email, phone, service, message. Posts to /api/lead. */
export function HomeContactForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true); setError(null);
    const err = await submitLead(e.currentTarget, "project");
    setBusy(false);
    if (err) setError(err); else router.push("/thank-you");
  };

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4 rounded-sm border border-white/15 bg-navy-700/80 p-6 backdrop-blur md:p-8" aria-label="Contact GulfNext Digital">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5"><label htmlFor="h-name" className={label}>Full name</label><input id="h-name" name="name" required autoComplete="name" className={field} /></div>
        <div className="flex flex-col gap-1.5"><label htmlFor="h-email" className={label}>Work email</label><input id="h-email" name="email" type="email" required autoComplete="email" className={field} /></div>
        <div className="flex flex-col gap-1.5"><label htmlFor="h-phone" className={label}>Phone</label><input id="h-phone" name="phone" type="tel" autoComplete="tel" className={field} /></div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="h-service" className={label}>Service</label>
          <select id="h-service" name="service" className={field} defaultValue="">
            <option value="" disabled className="text-[#0B1F3A]">Choose one</option>
            {practices.map((p) => <option key={p.id} className="text-[#0B1F3A]">{p.name}</option>)}
            <option className="text-[#0B1F3A]">A platform: Joya, Business Brain or Beto</option>
            <option className="text-[#0B1F3A]">Something else</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-1.5"><label htmlFor="h-msg" className={label}>How can we help?</label><textarea id="h-msg" name="message" rows={4} className={field} /></div>
      <FormGuard id="h-consent" dark />
      {error && <p role="alert" className="rounded-sm border border-[#fca5a5]/40 bg-[#7f1d1d]/40 px-3 py-2 text-sm text-white">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" icon="right">{busy ? "Sending…" : "Send message"}</Button>
        <a href={`mailto:${site.email}`} className="text-sm text-white/80 underline underline-offset-4 hover:text-white">or email {site.email}</a>
      </div>
    </form>
  );
}
