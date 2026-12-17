"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./brand";
import { Socials } from "./Socials";
import { footerCols, site } from "@/lib/site";
import { L, localeFromPath, switchPath, tr, ui } from "@/lib/i18n";

/** Footer link label in the active language (practices and sectors are keyed by their id). */
const labelFor = (l: string, h: string, ar: boolean) => {
  if (!ar) return l;
  const id = h.match(/#(\w[\w-]*)$/)?.[1] ?? h.match(/^\/industries\/([\w-]+)$/)?.[1];
  return tr(id ?? l, "ar") !== (id ?? l) ? tr(id ?? l, "ar") : tr(l, "ar");
};

export function Footer() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const ar = locale === "ar";
  const t = ui[locale];
  return (
    <>
      {/* Slim partner banner above the footer (the full story lives on /partners) */}
      {!/^(\/ar)?\/partners$/.test(pathname) && (
        <aside aria-label={tr("Partner programme", locale)} className="border-t border-line bg-sand-100">
          <div className="container-x flex flex-col items-start justify-between gap-3 py-5 sm:flex-row sm:items-center">
            <p className="text-[15px] text-body">{t.footer.partner} <span className="text-muted">{t.footer.partnerMuted}</span></p>
            <Link href={L("/partners", locale)} className="text-sm font-semibold text-accent underline underline-offset-4 hover:text-primary-strong">{t.footer.partnerCta}</Link>
          </div>
        </aside>
      )}

      <div className="bg-bg px-3 pb-3 pt-3 md:px-5 md:pb-5">
      <footer className="relative overflow-hidden rounded-sm bg-navy-900 text-white dark:bg-[#111111]">
        <div className="mx-auto flex max-w-[1320px] flex-col px-6 md:px-12 xl:px-16">
          {/* Top: who replies, and where we sit. Facts only, no slogan. */}
          <div className="grid gap-10 border-b border-white/12 py-12 md:py-16 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
            <div className="flex flex-col items-start gap-6">
              <Logo tone="light" />
              <p className="max-w-[420px] text-[clamp(22px,2.2vw,28px)] leading-[1.25] font-medium tracking-[-0.01em] text-white">
                {ar ? "يرد عليك أحد كبار فريقنا خلال يوم عمل واحد." : "A senior person replies within one working day."}
              </p>
              <Link href={L("/contact", locale)} className="inline-flex items-center gap-2 rounded-sm bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-400 hover:text-navy-900">
                {ar ? "تحدث إلينا" : "Talk to us"}
                <span aria-hidden className="rtl:-scale-x-100">→</span>
              </Link>
            </div>
            {site.offices.map((o) => (
              <div key={o.city} className="flex flex-col gap-2 border-t border-white/12 pt-5 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0">
                <span className="font-display text-2xl font-medium">{ar ? (o.city === "Dubai" ? "دبي" : "الرياض") : o.city}</span>
                <span className="text-sm text-white/75">{ar ? (o.city === "Dubai" ? "الخليج التجاري، دبي، الإمارات" : "طريق الملك فهد، الرياض، السعودية") : o.line}</span>
                <span className="text-sm text-white/55">{ar ? (o.city === "Dubai" ? "من الاثنين إلى الجمعة، 9:00 حتى 18:00 بتوقيت الخليج" : "من الأحد إلى الخميس، 9:00 حتى 18:00 بتوقيت الرياض") : o.hours}</span>
              </div>
            ))}
          </div>

          {/* Middle: contact details and link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)] lg:gap-8">
            <div className="col-span-2 flex flex-col gap-3 sm:col-span-3 lg:col-span-1">
              <span className="text-[13px] font-semibold text-white/55">{ar ? "معلومات التواصل" : "Contact"}</span>
              <a href={`mailto:${site.email}`} className="text-sm text-white/85 hover:text-white">{site.email}</a>
              <a href={site.phoneHref} className="text-sm text-white/85 hover:text-white">{t.globalLine}: <span dir="ltr">{site.phone}</span></a>
            </div>
            {footerCols.map((c) => (
              <nav key={c.title} aria-label={tr(c.title, locale)} className="flex flex-col gap-3">
                <span className="text-[13px] font-semibold text-white/55">{tr(c.title, locale)}</span>
                {c.links.map(([l, h]) => (
                  <Link key={l} href={L(h, locale)} className="text-sm text-white/85 transition-colors hover:text-teal-400">{labelFor(l, h, ar)}</Link>
                ))}
              </nav>
            ))}
          </div>

          {/* Bottom bar: language, legal line, socials */}
          <div className="flex flex-col items-start gap-5 border-t border-white/12 py-7 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={switchPath(pathname, ar ? "en" : "ar")} hrefLang={ar ? "en" : "ar"} className="inline-flex items-center gap-2 text-[13px] text-white/80 hover:text-white">
                <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></svg>
                {ar ? "English" : "العربية"}
              </Link>
              <button type="button" onClick={() => window.dispatchEvent(new Event("gn:cookies"))} className="text-[13px] text-white/65 hover:text-white">{t.footer.cookieSettings}</button>
              <Link href="/sitemap.xml" className="text-[13px] text-white/65 hover:text-white">{t.footer.sitemap}</Link>
            </div>
            <span className="text-[13px] text-white/65">© {new Date().getFullYear()} {site.legalName}. {t.footer.rights}</span>
            <Socials tone="dark" locale={locale} />
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
