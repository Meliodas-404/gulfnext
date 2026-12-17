import type { CaseFilter, CaseStudy } from "./cases";

/** Arabic copy for the case ledger, keyed by case slug. English data stays in cases.ts. */
export const casesAr: Record<string, { result: string; title: string; sector: string; country: string; client: string }> = {
  "ai-dispatch-routing-uae": { result: "38%", title: "توزيع أسرع بفضل التوجيه بالذكاء الاصطناعي", sector: "الخدمات اللوجستية", country: "الإمارات", client: "مؤسسة لوجستية في الإمارات" },
  "pdpl-90-days-ksa-banking": { result: "90 يومًا", title: "الامتثال لنظام حماية البيانات الشخصية في 40 فرعًا", sector: "البنوك", country: "السعودية", client: "مؤسسة مصرفية في السعودية" },
  "bilingual-commerce-qatar": { result: "64%", title: "مبيعات إلكترونية أكثر عبر متجر ثنائي اللغة", sector: "التجزئة", country: "قطر", client: "مؤسسة تجزئة في قطر" },
  "joya-front-desk-uae": { result: "70%", title: "استفسارات مكتب الاستقبال التي تتولاها جويا", sector: "الضيافة", country: "الإمارات", client: "مؤسسة ضيافة في الإمارات" },
  "private-ai-government-ksa": { result: "0", title: "مستندات أُرسلت إلى الخارج مع الذكاء الاصطناعي الخاص", sector: "الحكومة", country: "السعودية", client: "جهة حكومية في السعودية" },
  "business-brain-cash-uae": { result: "12 يومًا", title: "تحصيل نقدي أسرع مع بزنس برين", sector: "التوزيع", country: "الإمارات", client: "مؤسسة توزيع في الإمارات" },
};

export const caseFilterAr: Record<CaseFilter, string> = { All: "الكل", UAE: "الإمارات", KSA: "السعودية", Qatar: "قطر", AI: "الذكاء الاصطناعي", Security: "الأمن" };

export const caseAr = (c: CaseStudy) => casesAr[c.slug];
