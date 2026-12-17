"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";

const modes: Record<string, [string, string][]> = {
  Retail: [["Cashier", "COUNTER · RETURNS · SHIFT CLOSE"], ["Branch manager", "STOCK · STAFF · TARGETS"], ["Owner", "WATCH TOWER · CASH · HEALTH"]],
  Wholesale: [["Sales desk", "QUOTES · PRICE LISTS · CREDIT"], ["Warehouse lead", "PICKING · BATCHES · TRANSFERS"], ["Owner", "MARGINS · RECEIVABLES · HEALTH"]],
  Distribution: [["Sales officer", "VISITS · ORDERS · COLLECTIONS"], ["Route planner", "VANS · ROUTES · DELIVERIES"], ["Owner", "WATCH TOWER · CASH · HEALTH"]],
  Manufacturing: [["Production lead", "WORK ORDERS · BOM · YIELD"], ["Procurement", "SUPPLIERS · POS · LEAD TIMES"], ["Owner", "COSTS · CAPACITY · HEALTH"]],
  "Projects & real estate": [["Site engineer", "PROGRESS · MATERIALS · SNAGS"], ["Project manager", "BUDGETS · MILESTONES · CLAIMS"], ["Owner", "PORTFOLIO · CASH · HEALTH"]],
};

const modesAr: Record<string, [string, string][]> = {
  "التجزئة": [["أمين الصندوق", "نقطة البيع · المرتجعات · إغلاق الوردية"], ["مدير الفرع", "المخزون · الموظفون · الأهداف"], ["المالك", "برج المراقبة · النقد · صحة الأعمال"]],
  "الجملة": [["مكتب المبيعات", "عروض الأسعار · قوائم الأسعار · الائتمان"], ["مشرف المستودع", "التجهيز · الدفعات · التحويلات"], ["المالك", "الهوامش · الذمم المدينة · صحة الأعمال"]],
  "التوزيع": [["مندوب المبيعات", "الزيارات · الطلبات · التحصيل"], ["مخطط المسارات", "المركبات · المسارات · التوصيل"], ["المالك", "برج المراقبة · النقد · صحة الأعمال"]],
  "التصنيع": [["مشرف الإنتاج", "أوامر العمل · قوائم المواد · الإنتاجية"], ["المشتريات", "الموردون · أوامر الشراء · مهل التوريد"], ["المالك", "التكاليف · الطاقة الإنتاجية · صحة الأعمال"]],
  "المشاريع والعقارات": [["مهندس الموقع", "التقدم · المواد · الملاحظات"], ["مدير المشروع", "الميزانيات · المراحل · المطالبات"], ["المالك", "المحفظة · النقد · صحة الأعمال"]],
};

export function IndustryModes() {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const data = ar ? modesAr : modes;
  const keys = Object.keys(data);
  const [active, setActive] = useState(keys[0]);
  return (
    <>
      <div role="tablist" aria-label={ar ? "القطاع" : "Industry"} className="flex flex-wrap gap-2.5">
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
            {(data[active] ?? data[keys[0]]).map(([role, mods]) => (
              <motion.li key={role} variants={{ h: { opacity: 0, x: ar ? 8 : -8 }, s: { opacity: 1, x: 0 } }} transition={{ duration: 0.25 }}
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
