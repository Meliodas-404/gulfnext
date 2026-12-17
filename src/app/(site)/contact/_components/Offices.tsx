"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Socials } from "@/components/Socials";
import { localeFromPath, ui } from "@/lib/i18n";

const officeAr: Record<string, { city: string; line: string; hours: string }> = {
  AE: { city: "دبي", line: "الخليج التجاري، دبي، الإمارات", hours: "من الاثنين إلى الجمعة، 9:00 حتى 18:00 بتوقيت الخليج" },
  SA: { city: "الرياض", line: "طريق الملك فهد، الرياض، السعودية", hours: "من الأحد إلى الخميس، 9:00 حتى 18:00 بتوقيت الرياض" },
};

// Time zone and working days per office (0 = Sunday), keyed by country code.
const schedule: Record<string, { tz: string; days: number[] }> = {
  AE: { tz: "Asia/Dubai", days: [1, 2, 3, 4, 5] },
  SA: { tz: "Asia/Riyadh", days: [0, 1, 2, 3, 4] },
};

const dayIdx: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function isOpen(tz: string, days: number[], now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(now);
  const wd = dayIdx[parts.find((p) => p.type === "weekday")!.value];
  const h = Number(parts.find((p) => p.type === "hour")!.value);
  return days.includes(wd) && h >= 9 && h < 18;
}

export function Offices() {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div data-reveal className="flex flex-col gap-4 rounded-sm border border-line bg-surface p-6 md:p-8">
        <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-fg">
          <Mail aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.6} />
          <span className="flex flex-col">
            <span className="text-[13px] text-muted">{ar ? "البريد الإلكتروني" : "Email"}</span>
            <span className="text-base font-semibold group-hover:text-accent group-hover:underline" dir={ar ? "ltr" : undefined}>{site.email}</span>
          </span>
        </a>
        <a href={site.phoneHref} className="group flex items-center gap-3 text-fg">
          <Phone aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.6} />
          <span className="flex flex-col">
            <span className="text-[13px] text-muted">{ar ? ui.ar.globalLine : site.phoneLabel}</span>
            <span className="text-base font-semibold group-hover:text-accent group-hover:underline" dir={ar ? "ltr" : undefined}>{site.phone}</span>
          </span>
        </a>
        <div className="flex flex-col gap-3 border-t border-line pt-4">
          <span className="text-[13px] text-muted">{ar ? "تابعنا" : "Follow us"}</span>
          {ar ? <Socials locale="ar" /> : <Socials />}
        </div>
      </div>
      {site.offices.map((o) => {
        const sch = schedule[o.countryCode];
        const loc = ar ? officeAr[o.countryCode] : undefined;
        const open = now && sch ? isOpen(sch.tz, sch.days, now) : null;
        return (
          <div key={o.city} data-reveal className="flex flex-col gap-3.5 rounded-sm border border-line bg-surface p-6 transition-colors hover:border-primary md:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[26px] font-bold leading-8 text-fg">{loc?.city ?? o.city}</h3>
              <span aria-live="polite" className={`font-mono text-[11px] leading-[14px] ${open ? "text-success" : "text-muted"}`}>
                {open === null ? "" : open ? (ar ? "● مفتوح الآن" : "● OPEN NOW") : ar ? "○ مغلق" : "○ CLOSED"}
              </span>
            </div>
            <p className="text-sm leading-[22px] text-muted">{loc?.line ?? o.line}<br />{loc?.hours ?? o.hours}</p>
          </div>
        );
      })}
      {site.whatsapp && (
        <a data-reveal href={site.whatsapp} target="_blank" rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 rounded-sm border border-line bg-surface px-6 py-6 transition-colors hover:border-primary md:px-8">
          <span className="font-display text-lg font-bold leading-[22px] text-fg">{ar ? "تفضل واتساب؟" : "Prefer WhatsApp?"}</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            {ar ? "تحدث الآن" : "Chat now"} <ArrowUpRight aria-hidden className={ar ? "size-4 rtl:-scale-x-100" : "size-4"} />
          </span>
        </a>
      )}
    </div>
  );
}
