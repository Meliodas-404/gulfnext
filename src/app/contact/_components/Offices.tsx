"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

const offices = [
  { city: "Dubai", tz: "Asia/Dubai", days: [1, 2, 3, 4, 5], lines: ["Headquarters · Business Bay, Dubai, UAE", "Monday to Friday · 9:00 to 18:00 GST"], phone: site.phoneUae },
  { city: "Riyadh", tz: "Asia/Riyadh", days: [0, 1, 2, 3, 4], lines: ["Regional office · King Fahd Road, Riyadh, KSA", "Sunday to Thursday · 9:00 to 18:00 AST"], phone: site.phoneKsa },
];

const dayIdx: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function isOpen(tz: string, days: number[], now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(now);
  const wd = dayIdx[parts.find((p) => p.type === "weekday")!.value];
  const h = Number(parts.find((p) => p.type === "hour")!.value);
  return days.includes(wd) && h >= 9 && h < 18;
}

export function Offices() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {offices.map((o) => {
        const open = now ? isOpen(o.tz, o.days, now) : null;
        return (
          <div key={o.city} data-reveal className="flex flex-col gap-3.5 rounded-sm border border-line p-6 transition-colors hover:border-primary md:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[26px] font-bold leading-8 text-fg">{o.city}</h3>
              <span aria-live="polite" className={`font-mono text-[11px] leading-[14px] ${open === null ? "text-subtle" : open ? "text-success" : "text-muted"}`}>
                {open === null ? "" : open ? "● OPEN NOW" : "○ CLOSED"}
              </span>
            </div>
            <p className="text-sm leading-[22px] text-muted">{o.lines[0]}<br />{o.lines[1]}</p>
            <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="w-fit text-sm text-accent hover:underline">{o.phone}</a>
          </div>
        );
      })}
      <a data-reveal href={site.whatsapp} target="_blank" rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 rounded-sm border border-[#1F6B4F] bg-[#0E3B2E] px-6 py-6 transition-colors hover:border-[#4ADE80] md:px-8">
        <span className="flex flex-col gap-1">
          <span className="font-display text-lg font-bold leading-[22px] text-white">Prefer WhatsApp?</span>
          <span className="text-[13px] leading-4 text-[#A7F3D0]">Typical reply in under 1 hour</span>
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#4ADE80]">
          Chat now <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </a>
    </div>
  );
}
