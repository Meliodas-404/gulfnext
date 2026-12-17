"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

type TabId = "privacy" | "terms" | "cookies";
type Doc = { label: string; title: string; summary: string[]; sections: { h: string; p: string }[] };

const docs: Record<TabId, Doc> = {
  privacy: {
    label: "Privacy",
    title: "Privacy policy.",
    summary: ["We collect only what we need to reply to you and run this site.", "We aim to keep data in the UAE or Saudi Arabia.", "We do not sell personal data. You can ask us to see, correct or delete it."],
    sections: [
      { h: "Who we are", p: `This policy covers the website of ${site.legalName}, registered in Dubai, United Arab Emirates. We are the controller of personal data collected through this site. It is written to meet the UAE Personal Data Protection Law (Federal Decree Law No. 45 of 2021) and the Saudi Personal Data Protection Law.` },
      { h: "Data we collect", p: "Details you give us in forms: name, work email, phone, company, role and your message. Technical data such as browser type, pages visited and an approximate location, only if you accept analytics cookies. We do not ask for sensitive personal data through this site." },
      { h: "Why we use it", p: "To reply to your enquiry, arrange demos, assess partner and job applications, keep the site secure and, with your consent, understand how the site is used. Our legal bases are your consent, steps you ask us to take before a contract, and our legitimate interest in running a secure business website." },
      { h: "Where data is stored", p: "Enquiry data is stored with service providers we select for security and, where available, in region hosting in the UAE or Saudi Arabia. If data must be transferred outside these countries, we do so only where the law allows it and with suitable safeguards in place." },
      { h: "Sharing", p: "We share data only with providers who help us run this site and reply to you, such as hosting, email and analytics, under written agreements. We may disclose data if the law requires it. We never sell personal data." },
      { h: "How long we keep it", p: "Enquiries are kept for up to 24 months after our last contact, unless a contract or the law requires longer. Job applications are kept for up to 12 months. Analytics data is kept for up to 14 months." },
      { h: "Your rights", p: "You can ask to access, correct, delete or receive a copy of your data, object to or restrict its use, and withdraw consent at any time. You may also complain to the UAE Data Office or the Saudi Data and AI Authority (SDAIA)." },
      { h: "Contact", p: `For privacy questions and data requests, email ${site.email}. We aim to reply within 30 days.` },
    ],
  },
  terms: {
    label: "Terms",
    title: "Terms of use.",
    summary: ["Use this site fairly and lawfully.", "Our content and brands belong to us.", "Project work is governed by a separate signed agreement."],
    sections: [
      { h: "About these terms", p: `These terms apply to your use of this website, operated by ${site.legalName}, Dubai, United Arab Emirates. By using the site you accept them. If you do not agree, please do not use the site.` },
      { h: "Using this site", p: "You may browse, share and link to this site. Do not copy it at scale, scrape it, test it for weaknesses without permission, upload harmful code, or use it to send spam or unlawful content." },
      { h: "Our content", p: "Text, images, logos and platform names such as Joya, Business Brain and Beto are owned by GulfNext Digital or used with permission. You may not reuse them without our written consent." },
      { h: "No advice or offer", p: "Content on this site is general information. It is not a quote, an offer or professional advice for your situation. Any services we provide are governed by a signed agreement." },
      { h: "Links to other sites", p: "We may link to sites we do not control. We are not responsible for their content or privacy practices." },
      { h: "Liability", p: "We work to keep the site accurate and available, but we provide it as is. To the extent the law allows, we are not liable for losses arising from your use of the site." },
      { h: "Changes", p: "We may update these terms. The date at the top of this page shows when they last changed." },
      { h: "Governing law", p: "These terms are governed by the laws of the United Arab Emirates as applied in Dubai. Disputes go to the courts of Dubai unless a signed agreement says otherwise." },
    ],
  },
  cookies: {
    label: "Cookies",
    title: "Cookie policy.",
    summary: ["Necessary cookies keep the site working.", "Analytics and marketing cookies run only if you say yes.", "You can change your choice at any time."],
    sections: [
      { h: "What cookies are", p: "Cookies are small files a website stores in your browser. We also use similar browser storage. This policy explains which ones we use and how to control them." },
      { h: "Necessary", p: "These remember your theme, language and cookie choice and keep forms secure. The site cannot work properly without them, so they are always on. They do not build a profile of you." },
      { h: "Analytics", p: "With your consent we use Google Analytics 4 to measure visits and improve pages. It loads only after you accept analytics cookies. If you decline, it does not load." },
      { h: "Marketing", p: "Marketing cookies would help us measure campaigns. They are off unless you accept them, and we do not use them today without your consent." },
      { h: "Consent banner", p: "On your first visit a banner asks for your choice. You can accept all, reject all or choose by category. Rejecting is as easy as accepting." },
      { h: "Changing your choice", p: "Use the Cookie settings link in the footer of any page, or the button below, to change your choice at any time. You can also clear cookies in your browser settings." },
    ],
  },
};
const versions = [{ v: "v1.0", date: "17 December 2026", note: "First published." }];
const ids = Object.keys(docs) as TabId[];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export function LegalTabs() {
  const [tab, setTab] = useState<TabId>("privacy");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (ids.includes(h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const select = (id: TabId, focus = false) => {
    setTab(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) refs.current[id]?.focus();
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = ids.length;
    const map: Record<string, number> = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    select(ids[map[e.key]], true);
  };

  const doc = docs[tab];
  const toc = doc.sections.map((s) => s.h);

  return (
    <section aria-labelledby="legal-title" className="pb-24 pt-[140px] lg:pb-40 lg:pt-[170px]">
      <div className="container-x flex flex-col gap-12">
        <div className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow>Legal</Eyebrow></div>
            <h1 id="legal-title" data-reveal className="h1 text-fg">{doc.title}</h1>
          </div>
          <div data-reveal className="flex flex-col items-start gap-3.5 lg:items-end">
            <div role="tablist" aria-label="Legal documents" className="flex gap-0.5 rounded-sm border border-line-strong p-1">
              {ids.map((id, i) => (
                <button key={id} ref={(el) => { refs.current[id] = el; }} role="tab" type="button" id={`tab-${id}`}
                  aria-selected={tab === id} aria-controls={`panel-${id}`} tabIndex={tab === id ? 0 : -1}
                  onClick={() => select(id)} onKeyDown={(e) => onKey(e, i)}
                  className={clsx("rounded-sm px-4 py-2.5 text-sm leading-[18px] transition-colors",
                    tab === id ? "bg-primary font-semibold text-on-primary" : "text-fg hover:bg-surface")}>
                  {docs[id].label}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs leading-4 text-subtle">Last updated: 17 December 2026</p>
          </div>
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="flex flex-col gap-12 focus-visible:outline-offset-8 lg:flex-row lg:gap-20">
          <nav aria-label="On this page" className="hidden lg:block lg:w-[220px] lg:shrink-0">
            <ol className="sticky top-28 flex flex-col gap-1.5">
              {toc.map((t, i) => (
                <li key={t}>
                  <a href={`#${tab}-${slug(t)}`} onClick={(e) => { e.preventDefault(); document.getElementById(`${tab}-${slug(t)}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                    className="block py-2 pl-3.5 text-sm leading-[18px] text-muted transition-colors hover:text-accent">
                    {i + 1}. {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div id={tab} className="flex max-w-[760px] flex-1 scroll-mt-28 flex-col gap-7">
            <div id={`${tab}-summary`} className="flex scroll-mt-28 flex-col gap-3.5 rounded-sm border-l-2 border-primary bg-surface p-7">
              <h2 className="font-mono text-[11px] font-normal tracking-[0.14em] text-accent">IN PLAIN WORDS</h2>
              <ul className="flex flex-col gap-3.5">
                {doc.summary.map((s) => <li key={s} className="text-[17px] leading-7 text-fg"><span aria-hidden className="text-accent">› </span>{s}</li>)}
              </ul>
            </div>
            {doc.sections.map((s, i) => (
              <div key={s.h} id={`${tab}-${slug(s.h)}`} className="flex scroll-mt-28 flex-col gap-7">
                <h2 className="border-t border-line pt-6 font-display text-[26px] font-medium leading-8 text-fg">{i + 1}. {s.h}</h2>
                <p className="text-[17px] leading-[29px] text-body">{s.p}</p>
              </div>
            ))}
            {tab === "cookies" && (
              <button type="button" onClick={() => window.dispatchEvent(new Event("gn:cookies"))}
                className="w-fit rounded-sm bg-primary px-[26px] py-4 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">
                Manage cookie preferences
              </button>
            )}
            <div className="flex flex-col gap-3 border-t border-line pt-6 text-[15px] leading-6 text-body">
              <p>{site.legalName}, Dubai, United Arab Emirates. Contact: <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-2">{site.email}</a></p>
              <h2 className="font-display text-lg font-medium text-fg">Policy versions</h2>
              <ul>{versions.map((v) => <li key={v.v}>{v.v}, {v.date}: {v.note}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
