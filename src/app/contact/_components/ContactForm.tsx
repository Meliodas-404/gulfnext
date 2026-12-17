"use client";
import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ChevronDown, Wrench, Users, Monitor, Briefcase } from "lucide-react";
import { Button } from "@/components/ui";
import { FormGuard } from "@/components/FormGuard";
import { submitLead } from "@/lib/lead";
import { practices } from "@/lib/site";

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

const field = "w-full rounded-sm border bg-bg px-4 py-3.5 text-[15px] leading-[18px] text-fg placeholder:text-subtle transition-colors focus:border-primary focus:outline-none";
const labelCls = "text-[13px] leading-4 text-muted";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(fd: FormData): Errors {
  const e: Errors = {};
  if (!String(fd.get("name") ?? "").trim()) e.name = "Please enter your name.";
  const email = String(fd.get("email") ?? "").trim();
  if (!email) e.email = "Please enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email address.";
  if (String(fd.get("message") ?? "").trim().length < 10) e.message = "Please write at least a few words.";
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

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = cards.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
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
    const errs = validate(new FormData(form));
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
    if (err) { setFailure(err); setBusy(false); return; }
    router.push("/thank-you");
  };

  const onBlur = (e: React.FocusEvent<HTMLFormElement>) => {
    const name = (e.target as unknown as HTMLInputElement).name as keyof Errors;
    if (!["name", "email", "message"].includes(name) || !errors[name]) return;
    const errs = validate(new FormData(e.currentTarget));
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
      <div role="radiogroup" aria-label="What would you like to do?" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ id, title, desc, Icon }, i) => {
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
                "group flex flex-col gap-4 rounded-sm border p-6 text-left transition-colors duration-300 lg:p-7",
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
              <h2 className="font-display text-2xl font-medium leading-[30px] text-fg">{titles.careers}</h2>
              <p className="max-w-[460px] text-base leading-[26px] text-muted">We hire engineers and consultants in Dubai and Riyadh. See every open role and apply in minutes.</p>
              <Button href="/careers">View open roles</Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} aria-busy={busy} onBlur={onBlur} className="relative flex flex-col gap-4" aria-labelledby="form-title">
              <h2 id="form-title" className="pb-2 font-display text-2xl font-medium leading-[30px] text-fg">{titles[intent]}</h2>
              <input type="hidden" name="intent" value={intent} />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="f-name" className={labelCls}>Full name</label>
                  <input type="text" autoComplete="name" placeholder="Your name" {...inputProps("name")} />
                  <Err id="f-name-err" msg={errors.name} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="f-email" className={labelCls}>Work email</label>
                  <input type="email" autoComplete="email" placeholder="name@company.ae" {...inputProps("email")} />
                  <Err id="f-email-err" msg={errors.email} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="f-phone" className={labelCls}>Phone (optional)</label>
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" className={clsx(field, "border-line-strong")} />
                </div>
                <Select key={`svc-${intent}`} id="f-service" name="service" label="Service" options={services} defaultValue={intent === "demo" ? services[5] : undefined} />
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <Select id="f-country" name="country" label="Country" options={countries} />
                <Select key={intent} id="f-extra" name={intent === "project" ? "budget" : intent === "partner" ? "partnerType" : "platform"}
                  label={extra[intent].label} options={extra[intent].options} defaultValue={intent === "project" ? "Not sure yet" : undefined} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="f-message" className={labelCls}>What do you need?</label>
                <textarea rows={5} placeholder="A few lines about your goals and timeline" {...inputProps("message")} className={clsx(inputProps("message").className, "min-h-[120px] resize-y")} />
                <Err id="f-message-err" msg={errors.message} />
              </div>
              <FormGuard id="contact-consent" />
              {failure && <p role="alert" className="rounded-sm border border-danger px-4 py-3 text-sm text-danger">{failure}</p>}
              <div className="flex justify-end pt-2">
                <Button type="submit">{busy ? "Sending" : "Send message"}</Button>
              </div>
            </form>
          )}
        </div>
        {aside}
      </div>
    </div>
  );
}

function Select({ id, name, label, options, defaultValue }: { id: string; name: string; label: string; options: string[]; defaultValue?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelCls}>{label}</label>
      <div className="relative">
        <select id={id} name={name} defaultValue={defaultValue ?? options[0]} className={clsx(field, "appearance-none border-line-strong pr-10")}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
