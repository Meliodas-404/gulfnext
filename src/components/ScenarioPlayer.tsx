"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import clsx from "clsx";
import {
  Building2, Landmark, HeartPulse, GraduationCap, ShoppingBag, FileText, Briefcase, CalendarClock,
  TrendingUp, PackageSearch, ShieldCheck, Scale, Stethoscope, Monitor, Tablet, Smartphone, RotateCcw, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  hotel: Building2, bank: Landmark, hospital: HeartPulse, university: GraduationCap, mall: ShoppingBag, gov: FileText,
  expo: Briefcase, calendar: CalendarClock, sales: TrendingUp, stock: PackageSearch, shield: ShieldCheck, legal: Scale, health: Stethoscope,
};

export type Msg = { from: "user" | "ai" | "event"; text: string; sub?: string };
export type Scenario = { id: string; icon: string; title: string; desc: string; img: string; alt: string; place: string; messages: Msg[] };
export type Device = "kiosk" | "tabletop" | "mobile";

type Props = {
  id: string;
  title: string;
  intro: string;
  scenarios: Scenario[];
  devices?: { id: Device; label: string }[];
  defaultDevice?: Device;
  labels: { tabs: string; devices: string; replay: string; note: string; assistant: string };
  /** When set, the device screen shows this cutout (e.g. Joya in the uniform for that place) and the place photo sits behind the device. */
  screen?: { cutouts: Record<string, string>; fallback: string; label: string };
};

const deviceIcon: Record<Device, LucideIcon> = { kiosk: Monitor, tabletop: Tablet, mobile: Smartphone };

/** Clickable scenarios that play a short conversation inside a device frame over a scene photo. */
export function ScenarioPlayer({ id, title, intro, scenarios, devices, defaultDevice = "mobile", labels, screen }: Props) {
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<Device>(devices?.[0]?.id ?? defaultDevice);
  const [run, setRun] = useState(0);
  const s = scenarios[active];

  // Restart the script whenever the scenario, device or replay changes.
  useEffect(() => setRun((r) => r + 1), [active, device]);

  const frame = {
    kiosk: "aspect-[9/14] w-full max-w-[380px] rounded-[14px] p-3",
    tabletop: "aspect-[4/3] w-full max-w-[560px] rounded-[18px] p-3",
    mobile: "aspect-[9/18] w-full max-w-[320px] rounded-[36px] p-2.5",
  }[device];

  return (
    <section aria-labelledby={id} className="bg-[radial-gradient(ellipse_60%_70%_at_70%_50%,var(--navy-700)_0%,var(--navy-900)_70%)] py-24 lg:py-32">
      <div className="container-x flex flex-col gap-14 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex w-full flex-1 flex-col gap-8">
          <div data-reveal className="flex flex-col gap-4">
            <h2 id={id} className="h2 text-white">{title}</h2>
            <p className="max-w-[520px] text-[17px] leading-7 text-[#a9b6c8]">{intro}</p>
          </div>

          {devices && (
            <div role="radiogroup" aria-label={labels.devices} className="flex w-fit gap-1 rounded-full border border-white/15 p-1">
              {devices.map((d) => {
                const Icon = deviceIcon[d.id];
                const on = d.id === device;
                return (
                  <button key={d.id} role="radio" aria-checked={on} onClick={() => setDevice(d.id)}
                    className={clsx("flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors", on ? "bg-[#0BB58C] font-semibold text-[var(--navy-900)]" : "text-white/80 hover:bg-white/10")}>
                    <Icon aria-hidden className="size-4" strokeWidth={1.8} />{d.label}
                  </button>
                );
              })}
            </div>
          )}

          <div role="tablist" aria-label={labels.tabs} aria-orientation="vertical" className="flex w-full max-w-[560px] flex-col border-t border-white/10">
            {scenarios.map((u, i) => {
              const on = i === active;
              const Icon = icons[u.icon] ?? Building2;
              return (
                <button key={u.id} role="tab" id={`${id}-tab-${i}`} aria-selected={on} aria-controls={`${id}-panel`} onClick={() => setActive(i)}
                  className={clsx("flex items-center gap-4 border-s-2 border-b border-b-white/10 px-4 py-4 text-start transition-colors duration-300",
                    on ? "border-s-[#0BB58C] bg-[#0BB58C]/10" : "border-s-transparent hover:bg-white/[0.04]")}>
                  <Icon aria-hidden strokeWidth={1.7} className={clsx("size-[22px] shrink-0", on ? "text-[#0BB58C]" : "text-[#7d8ba0]")} />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className={clsx("text-[17px] leading-[22px] font-semibold", on ? "text-white" : "text-[#cbd5e1]")}>{u.title}</span>
                    <span className={clsx("text-sm leading-[18px]", on ? "text-[#a9b6c8]" : "text-[#7d8ba0]")}>{u.desc}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-white/50">{labels.note}</p>
        </div>

        <div className={clsx("relative flex w-full flex-1 flex-col items-center", screen && "py-8 lg:py-10")}>
          {screen && (
            <div aria-hidden className="absolute inset-0 -z-0 overflow-hidden rounded-[18px]">
              <Image key={s.img} src={s.img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="scenario-img scale-110 object-cover blur-[2px]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,27,41,0.35)_0%,rgba(12,27,41,0.85)_75%)]" />
            </div>
          )}
          <div className={clsx("relative border border-white/15 bg-[linear-gradient(180deg,#17252F_0%,#0A141C_100%)] shadow-[0_60px_120px_rgba(11,181,140,0.35)] transition-all duration-500", frame)}>
            <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`}
              className={clsx("relative h-full w-full overflow-hidden", device === "mobile" ? "rounded-[28px]" : "rounded-[8px]")}>
              {screen ? (
                <>
                  <Image src="/img/joya-gcc-lobby.webp" alt="" fill sizes="560px" className="object-cover" />
                  <span className={clsx("joya-sway absolute inset-x-0", device === "tabletop" ? "top-[3%] h-[150%]" : "top-[9%] h-full")}>
                    <Image key={s.id} src={screen.cutouts[s.id] ?? screen.fallback} alt={screen.label} fill sizes="560px" className="scenario-img object-contain object-top" />
                  </span>
                </>
              ) : (
                <Image key={s.img} src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 560px, 90vw" className="scenario-img object-cover" />
              )}
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,24,36,0.55)_0%,rgba(8,24,36,0.2)_35%,rgba(5,7,13,0.85)_100%)]" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <span className="rounded-full bg-navy-900/60 px-3 py-1 text-[11px] tracking-[0.08em] text-white backdrop-blur">{s.place}</span>
                <button onClick={() => setRun((r) => r + 1)} aria-label={labels.replay}
                  className="grid size-8 place-items-center rounded-full bg-navy-900/60 text-white backdrop-blur hover:bg-navy-900/80">
                  <RotateCcw aria-hidden className="size-4" />
                </button>
              </div>
              <ol key={run} aria-live="polite" className="absolute inset-x-3 bottom-3 flex flex-col gap-2">
                {s.messages.map((m, i) => (
                  <li key={i} style={{ ["--d" as string]: `${i * 0.9}s` }}
                    className={clsx("scenario-msg max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-[18px]",
                      m.from === "user" && "self-end rounded-ee-sm bg-[#0BB58C] text-[var(--navy-900)]",
                      m.from === "ai" && "self-start rounded-es-sm border border-white/15 bg-navy-900/85 text-white backdrop-blur",
                      m.from === "event" && "self-center rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[var(--navy-900)]")}>
                    {m.from === "ai" && <span className="mb-0.5 block text-[10px] tracking-[0.1em] text-[#0BB58C]">{labels.assistant}</span>}
                    {m.text}
                    {m.sub && <span className="mt-1 block text-[11px] opacity-70">{m.sub}</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {device === "kiosk" && devices && (
            <>
              <div aria-hidden className="h-[90px] w-[80px] border-x border-white/15 bg-[linear-gradient(180deg,#13212C_0%,#0A141C_100%)]" />
              <div aria-hidden className="h-3 w-[220px] rounded-sm border border-white/15 bg-[#13212C]" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
