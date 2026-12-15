"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";

const modes: Record<string, [string, string][]> = {
  Retail: [["Cashier", "COUNTER · RETURNS · SHIFT CLOSE"], ["Branch manager", "STOCK · STAFF · TARGETS"], ["Owner", "WATCH TOWER · CASH · HEALTH"]],
  Wholesale: [["Sales desk", "QUOTES · PRICE LISTS · CREDIT"], ["Warehouse lead", "PICKING · BATCHES · TRANSFERS"], ["Owner", "MARGINS · RECEIVABLES · HEALTH"]],
  Distribution: [["Sales officer", "VISITS · ORDERS · COLLECTIONS"], ["Route planner", "VANS · ROUTES · DELIVERIES"], ["Owner", "WATCH TOWER · CASH · HEALTH"]],
  Manufacturing: [["Production lead", "WORK ORDERS · BOM · YIELD"], ["Procurement", "SUPPLIERS · POS · LEAD TIMES"], ["Owner", "COSTS · CAPACITY · HEALTH"]],
  "Projects & real estate": [["Site engineer", "PROGRESS · MATERIALS · SNAGS"], ["Project manager", "BUDGETS · MILESTONES · CLAIMS"], ["Owner", "PORTFOLIO · CASH · HEALTH"]],
};

export function IndustryModes() {
  const keys = Object.keys(modes);
  const [active, setActive] = useState(keys[0]);
  return (
    <>
      <div role="tablist" aria-label="Industry" className="flex flex-wrap gap-2.5">
        {keys.map((k) => {
          const on = k === active;
          return (
            <button key={k} role="tab" aria-selected={on} aria-controls="bb-modes" onClick={() => setActive(k)}
              className={clsx(
                "rounded-sm px-4 py-2.5 text-sm leading-[18px] transition-colors duration-200",
                on ? "bg-primary font-semibold text-on-primary" : "border border-line-strong text-fg hover:border-primary hover:text-accent",
              )}>
              {k}
            </button>
          );
        })}
      </div>
      <div id="bb-modes" role="tabpanel" aria-live="polite" className="border-t border-line">
        <AnimatePresence mode="wait">
          <motion.ul key={active} initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.06 } } }}>
            {modes[active].map(([role, mods]) => (
              <motion.li key={role} variants={{ h: { opacity: 0, x: -8 }, s: { opacity: 1, x: 0 } }} transition={{ duration: 0.25 }}
                className="flex flex-col gap-1 border-b border-line py-3.5 transition-colors hover:bg-surface sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[15px] leading-[18px] text-fg">{role}</span>
                <span className="font-mono text-xs text-subtle">{mods}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </>
  );
}
