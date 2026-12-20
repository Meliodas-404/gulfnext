"use client";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost" | "link";

// Base colours, and the colour of the fill that sweeps in from the left on hover.
const styles: Record<Variant, { base: string; fill: string; hoverText: string }> = {
  primary: { base: "bg-primary text-on-primary", fill: "bg-primary-strong", hoverText: "group-hover:text-white" },
  light: { base: "bg-white text-[#0B1F3A]", fill: "bg-primary-strong", hoverText: "group-hover:text-white" },
  secondary: { base: "border border-line-strong text-fg", fill: "bg-primary-strong", hoverText: "group-hover:text-white" },
  ghost: { base: "border border-white/30 text-white", fill: "bg-white", hoverText: "group-hover:text-[#0B1F3A]" },
  link: { base: "text-accent px-0! py-0!", fill: "", hoverText: "" },
};

/**
 * Button that stays fixed in place on hover: a fill sweeps in from the left and the
 * arrow flies out top right while a fresh one slides in from the bottom left.
 */
export function Button({
  href, children, variant = "primary", size = "md", icon = "up", className, onClick, type = "button",
}: {
  href?: string; children: ReactNode; variant?: Variant; size?: "sm" | "md" | "lg";
  icon?: "up" | "right" | "none"; className?: string; onClick?: () => void; type?: "button" | "submit";
}) {
  const sizes = { sm: "px-4 py-2.5 text-sm", md: "px-[26px] py-4 text-[15px]", lg: "px-[30px] py-[18px] text-base" };
  const Icon = icon === "up" ? ArrowUpRight : ArrowRight;
  const s = styles[variant];
  const out = icon === "up" ? "group-hover:translate-x-4 group-hover:-translate-y-4" : "group-hover:translate-x-4";
  const inn = icon === "up" ? "-translate-x-4 translate-y-4" : "-translate-x-4";

  const inner = (
    <span
      className={clsx(
        "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm font-sans font-semibold whitespace-nowrap",
        "transition-colors duration-300 ease-out active:opacity-90",
        sizes[size], s.base, className,
      )}
    >
      {s.fill && (
        <span aria-hidden className={clsx(
          "absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100",
          s.fill,
        )} />
      )}
      <span className={clsx("transition-colors duration-300", s.hoverText, variant === "link" && "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] group-hover:bg-[length:100%_1px]")}>
        {children}
      </span>
      {icon !== "none" && (
        <span aria-hidden className={clsx("relative size-4 overflow-hidden transition-colors duration-300", s.hoverText)}>
          <Icon className={clsx("absolute inset-0 size-4 transition-transform duration-300 ease-out rtl:-scale-x-100", out)} />
          <Icon className={clsx("absolute inset-0 size-4 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 rtl:-scale-x-100", inn)} />
        </span>
      )}
    </span>
  );

  if (href) return <Link href={href} onClick={onClick} className="inline-flex rounded-sm">{inner}</Link>;
  return <button type={type} onClick={onClick} className="inline-flex rounded-sm">{inner}</button>;
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={clsx("group inline-flex items-center gap-2 font-sans text-[15px] font-semibold text-accent", className)}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

/** Round 2 brief: bracketed monospace labels above headings are gone. Kept as a no-op so call sites compile. */
export function Eyebrow(props: { children?: ReactNode; className?: string }) {
  void props;
  return null;
}

export function SectionHead({
  eyebrow, title, aside, className,
}: { eyebrow: string; title: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <div className={clsx("flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div data-reveal className="flex max-w-[760px] flex-col gap-5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="h2 text-fg">{title}</h2>
      </div>
      {aside && <div data-reveal className="max-w-[420px] text-base leading-[26px] text-muted">{aside}</div>}
    </div>
  );
}

export function Chip({ children, active, className }: { children: ReactNode; active?: boolean; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex cursor-pointer items-center rounded-sm px-4 py-2.5 text-sm whitespace-nowrap transition-colors duration-200",
        active ? "bg-primary font-semibold text-on-primary" : "border border-line-strong text-fg hover:border-primary hover:text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
