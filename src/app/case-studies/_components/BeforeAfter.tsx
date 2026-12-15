"use client";
import { motion } from "motion/react";

const rows = [
  { label: "Before", value: "8.0 h", pct: 100, bar: "bg-line-strong", text: "text-fg", labelCls: "text-muted" },
  { label: "After", value: "5.0 h", pct: 62, bar: "bg-primary", text: "text-accent", labelCls: "text-fg" },
];

/** Daily planning hours bars that grow when scrolled into view. */
export function BeforeAfter() {
  return (
    <div data-reveal className="flex flex-col gap-5 rounded-sm border border-line-strong bg-surface p-6 md:p-9">
      <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">DAILY PLANNING HOURS · BEFORE vs AFTER</span>
      {rows.map((r, i) => (
        <div key={r.label} className="flex items-center gap-4">
          <span className={`w-[60px] shrink-0 text-sm md:w-[70px] ${r.labelCls}`}>{r.label}</span>
          <div className="h-7 flex-1">
            <motion.div
              className={`h-full rounded-sm ${r.bar}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${r.pct}%` }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className={`w-12 shrink-0 font-mono text-sm ${r.text}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}
