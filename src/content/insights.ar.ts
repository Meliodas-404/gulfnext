import type { InsightCategory, InsightFilter } from "./insights";

/** Arabic copy for the insights index, keyed by slug. English data stays in insights.ts. */
export const featuredInsightAr = {
  title: "الذكاء الاصطناعي العربي في 2027: ما الذي يجب أن تعتمده مؤسسات الخليج الآن.",
  excerpt: "اللهجات وإقامة البيانات والتكلفة الحقيقية للنماذج الخاصة: دليل عملي لمديري تقنية المعلومات في الإمارات والسعودية.",
  author: "فريق التحرير في جلف نكست ديجيتال",
  date: "12 ديسمبر 2026",
  imageAlt: "كتاب زجاجي لامع ثلاثي الأبعاد يرمز إلى دليل الذكاء الاصطناعي العربي",
};

export const insightsAr: Record<string, { date: string; title: string }> = {};

export const insightCategoryAr: Record<InsightCategory, string> = { AI: "الذكاء الاصطناعي", Compliance: "الامتثال", Cloud: "السحابة", Security: "الأمن", Software: "البرمجيات" };

export const insightFilterAr: Record<InsightFilter, string> = { All: "الكل", AI: "الذكاء الاصطناعي", Compliance: "الامتثال", Cloud: "السحابة", Security: "الأمن", Arabic: "بالعربية" };
