"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { L, localeFromPath, ui } from "@/lib/i18n";

/** Hidden anti-spam fields plus the PDPL consent line. Drop inside any lead form. */
export function FormGuard({ id = "consent", dark = false }: { id?: string; dark?: boolean }) {
  const [t] = useState(() => (typeof window === "undefined" ? 0 : Date.now()));
  const locale = localeFromPath(usePathname() || "/");
  const f = ui[locale].form;
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-hp`}>{f.hp}</label>
        <input id={`${id}-hp`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="_t" value={t || ""} />
      <label htmlFor={id} className={`flex items-start gap-2.5 text-[13px] leading-5 ${dark ? "text-white/80" : "text-muted"}`}>
        <input id={id} name="consent" value="yes" type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[#0F6FA6]" />
        <span>
          {f.consent}{" "}
          <Link href={L("/legal#privacy", locale)} className={`underline underline-offset-2 ${dark ? "text-white" : "text-accent"}`}>{f.notice}</Link> {f.consentTail}
        </span>
      </label>
    </>
  );
}
