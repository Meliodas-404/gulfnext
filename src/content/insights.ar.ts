import type { InsightCategory, InsightFilter } from "./insights";

/** Arabic copy for the insights index, keyed by slug. English data stays in insights.ts. */
export const featuredInsightAr = {
  title: "الذكاء الاصطناعي العربي في 2027: ما الذي يجب أن تعتمده مؤسسات الخليج الآن.",
  excerpt: "اللهجات وإقامة البيانات والتكلفة الحقيقية للنماذج الخاصة: دليل عملي لمديري تقنية المعلومات في الإمارات والسعودية.",
  author: "فريق التحرير في جلف نكست ديجيتال",
  date: "12 ديسمبر 2026",
  imageAlt: "كتاب زجاجي لامع ثلاثي الأبعاد يرمز إلى دليل الذكاء الاصطناعي العربي",
};

export const insightsAr: Record<string, { date: string; title: string }> = {
  "uae-pdpl-vs-ksa-pdpl": { date: "8 ديسمبر 2026", title: "قانون حماية البيانات في الإمارات مقابل نظام حماية البيانات في السعودية: قائمة التحقق" },
  "in-region-cloud-regulated-data": { date: "1 ديسمبر 2026", title: "اختيار سحابة داخل المنطقة للبيانات الخاضعة للتنظيم" },
  "digital-humans-front-desk": { date: "24 نوفمبر 2026", title: "البشر الرقميون في مكتب الاستقبال: بيانات 6 أشهر" },
  "nca-ecc-controls": { date: "17 نوفمبر 2026", title: "ضوابط الأمن السيبراني الأساسية من الهيئة الوطنية للأمن السيبراني، مشروحة لمديري تقنية المعلومات" },
  "zatca-e-invoicing-phase-2": { date: "10 نوفمبر 2026", title: "المرحلة الثانية من الفوترة الإلكترونية لدى هيئة الزكاة والضريبة والجمارك، بشرح مبسط" },
};

export const insightCategoryAr: Record<InsightCategory, string> = { AI: "الذكاء الاصطناعي", Compliance: "الامتثال", Cloud: "السحابة", Security: "الأمن", Software: "البرمجيات" };

export const insightFilterAr: Record<InsightFilter, string> = { All: "الكل", AI: "الذكاء الاصطناعي", Compliance: "الامتثال", Cloud: "السحابة", Security: "الأمن", Arabic: "بالعربية" };
