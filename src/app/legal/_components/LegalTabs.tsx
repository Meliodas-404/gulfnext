"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui";

type TabId = "privacy" | "terms" | "cookies";
type Doc = { label: string; title: string; summary: string[]; sections: { h: string; p: string }[] };

const docs: Record<TabId, Doc> = {
  privacy: {
    label: "Privacy",
    title: "Privacy policy.",
    summary: ["We only collect what we need to reply to you.", "Your data stays in the UAE or KSA.", "We never sell it or train AI on it."],
    sections: [
      { h: "Data we collect", p: "Name, work email, company and the message you send through our forms. Basic analytics only with your consent." },
      { h: "Where data is stored", p: "On in region servers in the UAE and Saudi Arabia, encrypted at rest and in transit." },
      { h: "Your rights", p: "Access, correct or delete your data at any time. Email privacy@gulfnextdigital.com." },
      { h: "Contact our DPO", p: "Our Data Protection Officer answers within 30 days. Write to dpo@gulfnextdigital.com or to our Dubai office." },
    ],
  },
  terms: {
    label: "Terms",
    title: "Terms of use.",
    summary: ["Use this site fairly and lawfully.", "Our content and brands belong to us.", "Project work is governed by a signed agreement."],
    sections: [
      { h: "Using this site", p: "You may browse, share and link to this site. Do not copy it at scale, probe it for weaknesses or use it to send spam." },
      { h: "Our content", p: "Text, images, logos and platform names such as Joya, Business Brain and Beto are owned by GulfNext Digital or used with permission." },
      { h: "No advice", p: "Content on this site is general information. It is not a quote, an offer or professional advice for your situation." },
      { h: "Governing law", p: "These terms follow the laws of the UAE. Disputes go to the courts of Dubai unless a signed agreement says otherwise." },
    ],
  },
  cookies: {
    label: "Cookies",
    title: "Cookie policy.",
    summary: ["Essential cookies keep the site working.", "Analytics only run if you say yes.", "You can change your choice at any time."],
    sections: [
      { h: "Essential cookies", p: "These remember your theme, language and cookie choice. They cannot be switched off and hold no personal profile." },
      { h: "Analytics cookies", p: "With your consent we measure visits in aggregate to improve pages. Data is stored in region and kept for 13 months." },
      { h: "Third parties", p: "We do not use advertising cookies. Embedded content such as maps or video may set its own cookies when you play it." },
      { h: "Your choice", p: "Change your preferences below or clear cookies in your browser settings at any time." },
    ],
  },
};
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
  const toc = ["Summary", ...doc.sections.map((s) => s.h)];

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
            <p className="font-mono text-xs leading-4 text-subtle">UPDATED 01 DEC 2026 · UAE AND KSA PDPL</p>
          </div>
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="flex flex-col gap-12 focus-visible:outline-offset-8 lg:flex-row lg:gap-20">
          <nav aria-label="On this page" className="hidden lg:block lg:w-[220px] lg:shrink-0">
            <ol className="sticky top-28 flex flex-col gap-1.5">
              {toc.map((t, i) => (
                <li key={t}>
                  <a href={`#${tab}-${slug(t)}`} onClick={(e) => { e.preventDefault(); document.getElementById(`${tab}-${slug(t)}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                    className={clsx("block py-2 text-sm leading-[18px] transition-colors hover:text-accent",
                      i === 0 ? "border-l-2 border-primary pl-3 font-semibold text-accent" : "pl-3.5 text-muted")}>
                    {i + 1}. {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex max-w-[760px] flex-1 flex-col gap-7">
            <div id={`${tab}-summary`} className="flex scroll-mt-28 flex-col gap-3.5 rounded-sm border-l-2 border-primary bg-surface p-7">
              <h2 className="font-mono text-[11px] font-normal tracking-[0.14em] text-accent">IN PLAIN WORDS</h2>
              <ul className="flex flex-col gap-3.5">
                {doc.summary.map((s) => <li key={s} className="text-[17px] leading-7 text-fg"><span aria-hidden className="text-accent">› </span>{s}</li>)}
              </ul>
            </div>
            {doc.sections.map((s, i) => (
              <div key={s.h} id={`${tab}-${slug(s.h)}`} className="flex scroll-mt-28 flex-col gap-7">
                <h2 className="border-t border-line pt-6 font-display text-[26px] font-medium leading-8 text-fg">{i + 2}. {s.h}</h2>
                <p className="text-[17px] leading-[29px] text-body">{s.p}</p>
              </div>
            ))}
            {tab === "cookies" && (
              <button type="button" onClick={() => window.dispatchEvent(new Event("gn:cookies"))}
                className="w-fit rounded-sm bg-primary px-[26px] py-4 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">
                Manage cookie preferences
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
