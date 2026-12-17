import type { Team } from "./jobs";

/** Arabic copy for the roles list, keyed by the English job title. English data stays in jobs.ts. */
export const jobTitleAr: Record<string, string> = {
  "Senior AI Engineer, Arabic NLP": "مهندس ذكاء اصطناعي أول، معالجة اللغة العربية",
  "Full Stack Engineer": "مهندس برمجيات متكامل",
  "Cloud Platform Engineer": "مهندس منصات سحابية",
  "Enterprise Account Executive, KSA": "مدير حسابات المؤسسات، السعودية",
  "SOC Analyst": "محلل مركز العمليات الأمنية",
  "Mobile Engineer, React Native": "مهندس تطبيقات جوال، React Native",
  "Backend Engineer, Payments": "مهندس أنظمة خلفية، المدفوعات",
  "DevSecOps Engineer": "مهندس DevSecOps",
  "Frontend Engineer": "مهندس واجهات أمامية",
  "Machine Learning Engineer, Speech": "مهندس تعلم آلي، الكلام",
  "Data Engineer": "مهندس بيانات",
  "Partner Sales Manager, UAE": "مدير مبيعات الشركاء، الإمارات",
};

export const teamAr: Record<Team, string> = { Engineering: "الهندسة", "AI and data": "الذكاء الاصطناعي والبيانات", Sales: "المبيعات", Security: "الأمن" };
export const cityAr: Record<string, string> = { Dubai: "دبي", Riyadh: "الرياض" };
export const jobTypeAr: Record<string, string> = { "Full time": "دوام كامل" };
