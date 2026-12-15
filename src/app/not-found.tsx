import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { Rosette } from "@/components/brand";
import { Glow404 } from "./_components/notfound/Glow404";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

const links = [["Home", "/"], ["Services", "/services"], ["Contact us", "/contact"]];

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="relative overflow-hidden pb-24 pt-[140px] lg:min-h-[880px] lg:pt-[200px]">
      <div className="container-x relative flex flex-col-reverse gap-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-8">
          <div data-reveal><Eyebrow>Error 404</Eyebrow></div>
          <h1 id="nf-title" data-reveal className="h1 text-fg">Wrong turn.</h1>
          <p data-reveal className="lead text-body">This page doesn&apos;t exist. Try one of these instead.</p>
          <ul data-reveal className="w-full max-w-[520px] border-t border-line">
            {links.map(([l, h]) => (
              <li key={h} className="border-b border-line">
                <Link href={h} className="group flex items-center justify-between py-[18px] font-display text-lg font-bold leading-[22px] text-fg transition-colors hover:text-accent">
                  {l}<ArrowRight aria-hidden className="size-[18px] text-accent transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">
          <Rosette className="absolute inset-0 size-full opacity-[0.12]" />
          <Glow404 />
        </div>
      </div>
    </section>
  );
}
