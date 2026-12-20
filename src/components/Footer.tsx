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
        <aside aria-label={tr("Partner programme", locale)} className="partner-band relative isolate overflow-hidden bg-[#071629] text-white">
          {/* Abstract brand light: coloured bands sweep in and converge into one beam behind the call to action. */}
          <svg aria-hidden viewBox="0 0 1440 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full -scale-x-100 rtl:scale-x-100">
            <defs>
              <linearGradient id="pb-teal" x1="0" x2="1"><stop offset="0" stopColor="#0B7A75" stopOpacity="0.95" /><stop offset="0.75" stopColor="#2FB7AE" stopOpacity="0.55" /><stop offset="1" stopColor="#2FB7AE" stopOpacity="0" /></linearGradient>
              <linearGradient id="pb-gold" x1="0" x2="1"><stop offset="0" stopColor="#C8963E" stopOpacity="0.9" /><stop offset="0.7" stopColor="#E7B866" stopOpacity="0.5" /><stop offset="1" stopColor="#E7B866" stopOpacity="0" /></linearGradient>
              <linearGradient id="pb-blue" x1="0" x2="1"><stop offset="0" stopColor="#1E4E8C" stopOpacity="0.95" /><stop offset="0.8" stopColor="#3B6FB6" stopOpacity="0.45" /><stop offset="1" stopColor="#3B6FB6" stopOpacity="0" /></linearGradient>
              <linearGradient id="pb-mint" x1="0" x2="1"><stop offset="0" stopColor="#7FE0D6" stopOpacity="0.8" /><stop offset="1" stopColor="#7FE0D6" stopOpacity="0" /></linearGradient>
              <linearGradient id="pb-beam" x1="0" x2="1"><stop offset="0" stopColor="#2FB7AE" stopOpacity="0" /><stop offset="0.45" stopColor="#2FB7AE" stopOpacity="0.55" /><stop offset="0.75" stopColor="#C8963E" stopOpacity="0.45" /><stop offset="1" stopColor="#3B6FB6" stopOpacity="0.5" /></linearGradient>
              <filter id="pb-soft" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
            </defs>
            <g filter="url(#pb-soft)" className="partner-flow">
              <path d="M-40 -30 C 380 -10, 640 70, 980 112 L 980 128 C 640 140, 380 130, -40 70 Z" fill="url(#pb-blue)" />
              <path d="M-40 40 C 360 50, 640 92, 980 116 L 980 124 C 640 130, 360 120, -40 96 Z" fill="url(#pb-gold)" />
              <path d="M-40 100 C 380 104, 660 114, 980 118 L 980 122 C 660 126, 380 136, -40 140 Z" fill="url(#pb-mint)" />
              <path d="M-40 150 C 360 128, 640 126, 980 120 L 980 126 C 640 148, 360 190, -40 210 Z" fill="url(#pb-teal)" />
              <path d="M-40 200 C 380 180, 640 150, 980 124 L 980 134 C 640 190, 380 250, -40 280 Z" fill="url(#pb-blue)" />
            </g>
            <rect x="760" y="108" width="720" height="24" fill="url(#pb-beam)" filter="url(#pb-soft)" />
          </svg>
          {/* Navy wash on the text side keeps the copy at full contrast over the colour. */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgb(7_22_41/0)_0%,rgb(7_22_41/0.3)_45%,rgb(7_22_41/0.85)_100%)] rtl:bg-[linear-gradient(90deg,rgb(7_22_41/0)_0%,rgb(7_22_41/0.3)_45%,rgb(7_22_41/0.85)_100%)]" />
          <div className="container-x flex min-h-[160px] flex-col items-start justify-center gap-5 py-10 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="flex max-w-[460px] flex-col gap-1.5">
              <p className="font-display text-[19px] leading-7 font-semibold text-white">{t.footer.partner}</p>
              <p className="text-[15px] leading-6 text-white/70">{t.footer.partnerMuted}</p>
            </div>
            <Link href={L("/partners", locale)} className="group inline-flex shrink-0 items-center gap-2.5 rounded-sm bg-white px-7 py-4 text-base font-semibold text-navy-900 shadow-[0_8px_24px_rgb(0_0_0/0.25)] transition-colors hover:bg-[#2FB7AE]">
              {t.footer.partnerCta.replace(/\s*[→←]\s*$/, "")}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">→</span>
            </Link>
          </div>
        </aside>
      )}

      <footer className="relative bg-navy-900 text-white dark:border-t dark:border-line dark:bg-[#050505]">
        <div className="container-x flex flex-col">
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
    </>
  );
}
