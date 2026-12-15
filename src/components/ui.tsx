"use client";
import Link from "next/link";
import clsx from "clsx";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost" | "link";

const styles: Record<Variant, string> = {
  primary: "bg-primary text-ink hover:bg-[#6cc3ee]",
  light: "bg-white text-ink hover:bg-[#e6f4fc]",
  secondary: "border border-line-strong text-fg hover:border-primary hover:text-primary bg-transparent",
  ghost: "border border-white/30 text-white hover:border-white hover:bg-white/10",
  link: "text-accent px-0! py-0! hover:gap-3",
};

/** Button with a subtle magnetic pull and an arrow that nudges on hover. */
export function Button({
  href, children, variant = "primary", size = "md", icon = "up", className, onClick, type = "button",
}: {
  href?: string; children: ReactNode; variant?: Variant; size?: "sm" | "md" | "lg";
  icon?: "up" | "right" | "none"; className?: string; onClick?: () => void; type?: "button" | "submit";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (variant === "link" || e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.18);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const reset = () => { x.set(0); y.set(0); };

  const sizes = { sm: "px-4 py-2.5 text-sm", md: "px-[26px] py-4 text-[15px]", lg: "px-[30px] py-[18px] text-base" };
  const Icon = icon === "up" ? ArrowUpRight : ArrowRight;

  const inner = (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.97 }}
      className={clsx(
        "group relative inline-flex items-center justify-center gap-2 rounded-sm font-sans font-semibold whitespace-nowrap",
        "transition-[background-color,border-color,color,gap] duration-300 ease-out",
        sizes[size], styles[variant], className,
      )}
    >
      <span>{children}</span>
      {icon !== "none" && (
        <Icon aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </motion.span>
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
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={clsx("eyebrow", className)}>[ {children} ]</span>;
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
        active ? "bg-primary font-semibold text-ink" : "border border-line-strong text-fg hover:border-primary hover:text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
