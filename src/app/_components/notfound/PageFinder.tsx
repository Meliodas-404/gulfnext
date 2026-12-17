"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

const pages: [string, string][] = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Platforms: Joya", "/platforms/joya"],
  ["Platforms: Business Brain", "/platforms/business-brain"],
  ["Platforms: Beto", "/platforms/beto"],
  ["Case studies", "/case-studies"],
  ["About", "/about"],
  ["Leadership", "/about/leadership"],
  ["Partner programme", "/partners"],
  ["Careers", "/careers"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
  ["Legal", "/legal"],
];

/** Client side filter over the site's main pages. */
export function PageFinder() {
  const id = useId();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const list = term ? pages.filter(([name, href]) => name.toLowerCase().includes(term) || href.includes(term)) : pages;

  return (
    <div className="flex w-full max-w-[520px] flex-col gap-4">
      <label htmlFor={id} className="font-mono text-[11px] tracking-[0.14em] text-subtle">FIND A PAGE</label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a page name"
          aria-controls={`${id}-list`} autoComplete="off"
          className="min-h-[48px] w-full rounded-sm border border-line-strong bg-surface py-3 pl-11 pr-4 text-[15px] text-fg placeholder:text-muted focus:border-primary focus:outline-none" />
      </div>
      <p className="sr-only" aria-live="polite">{list.length} pages found</p>
      <ul id={`${id}-list`} className="max-h-[360px] overflow-y-auto border-t border-line">
        {list.map(([name, href]) => (
          <li key={href} className="border-b border-line">
            <Link href={href} className="group flex items-center justify-between py-[14px] font-display text-[17px] font-bold leading-[22px] text-fg transition-colors hover:text-accent">
              {name}<ArrowRight aria-hidden className="size-[18px] text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="py-4 text-sm text-muted">No page matches. Try another word or contact us.</li>}
      </ul>
    </div>
  );
}
