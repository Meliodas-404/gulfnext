/**
 * Locale helpers and the shared UI dictionary (nav, footer, forms, banner).
 * English pages live at /..., Arabic pages at /ar/... with the same path after the prefix.
 */
export type Locale = "en" | "ar";

export const localeFromPath = (path: string): Locale => (path === "/ar" || path.startsWith("/ar/") ? "ar" : "en");

/** Same page in the other language. */
export function switchPath(path: string, to: Locale) {
  const bare = localeFromPath(path) === "ar" ? path.replace(/^\/ar(?=\/|$)/, "") || "/" : path;
  return to === "ar" ? (bare === "/" ? "/ar" : `/ar${bare}`) : bare;
}

/** Prefix an internal href for the given locale ("/services" -> "/ar/services"). Leaves hashes and externals alone. */
export function L(href: string, locale: Locale) {
  if (locale === "en" || !href.startsWith("/") || href.startsWith("/ar")) return href;
  if (href.startsWith("/og") || href.startsWith("/api") || href.startsWith("/img") || href.startsWith("/sitemap")) return href;
  return href === "/" ? "/ar" : `/ar${href}`;
}

/** Western digits are kept in Arabic copy (common across the Gulf for business sites). */
export const ui = {
  en: {
    skip: "Skip to content",
    nav: { services: "Services", industries: "Industries", platforms: "Platforms", cases: "Case studies", company: "Company", talk: "Talk to us", menuOpen: "Open menu", menuClose: "Close menu", call: "Call GulfNext Digital", contact: "Contact", leadership: "Leadership", allServices: "All services", allIndustries: "All industries", ourPlatforms: "Our platforms", language: "العربية", languageLabel: "Arabic version" },
    footer: { tagline: "AI, software, cloud and security for GCC enterprises.", partner: "Resell or integrate our platforms in the GCC?", partnerMuted: "Join the partner programme.", partnerCta: "Become a partner →", rights: "All rights reserved.", cookieSettings: "Cookie settings", sitemap: "Sitemap", social: "GulfNext Digital on social media" },
    cookie: { title: "Your privacy", body: "We use necessary cookies to run this site. With your consent we also use analytics to improve it.", policy: "Cookie policy", reject: "Reject all", accept: "Accept all", manage: "Manage cookies", save: "Save my choices", necessary: "Necessary", necessaryD: "Always on", analytics: "Analytics", analyticsD: "Usage stats", marketing: "Marketing", marketingD: "Campaign tracking" },
    form: { consent: "I agree that GulfNext Digital may use these details to reply to my enquiry, as described in the", notice: "privacy notice", consentTail: "(UAE and KSA PDPL).", hp: "Leave this field empty", name: "Full name", email: "Work email", phone: "Phone", service: "Service", choose: "Choose one", help: "How can we help?", send: "Send message", sending: "Sending…", orEmail: "or email", platformOpt: "A platform: Joya, Business Brain or Beto", other: "Something else" },
    globalLine: "Global line",
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    nav: { services: "الخدمات", industries: "القطاعات", platforms: "المنصات", cases: "دراسات الحالة", company: "الشركة", talk: "تحدث إلينا", menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة", call: "اتصل بجلف نكست ديجيتال", contact: "تواصل معنا", leadership: "القيادة", allServices: "جميع الخدمات", allIndustries: "جميع القطاعات", ourPlatforms: "منصاتنا", language: "English", languageLabel: "English version" },
    footer: { tagline: "الذكاء الاصطناعي والبرمجيات والسحابة والأمن لمؤسسات الخليج.", partner: "هل تعيد بيع منصاتنا أو تدمجها في الخليج؟", partnerMuted: "انضم إلى برنامج الشركاء.", partnerCta: "كن شريكًا ←", rights: "جميع الحقوق محفوظة.", cookieSettings: "إعدادات ملفات الارتباط", sitemap: "خريطة الموقع", social: "جلف نكست ديجيتال على وسائل التواصل" },
    cookie: { title: "خصوصيتك", body: "نستخدم ملفات الارتباط الضرورية لتشغيل هذا الموقع. وبموافقتك نستخدم التحليلات أيضًا لتحسينه.", policy: "سياسة ملفات الارتباط", reject: "رفض الكل", accept: "قبول الكل", manage: "إدارة ملفات الارتباط", save: "حفظ اختياراتي", necessary: "ضرورية", necessaryD: "مفعلة دائمًا", analytics: "التحليلات", analyticsD: "إحصاءات الاستخدام", marketing: "التسويق", marketingD: "تتبع الحملات" },
    form: { consent: "أوافق على أن تستخدم جلف نكست ديجيتال هذه البيانات للرد على استفساري، كما هو موضح في", notice: "إشعار الخصوصية", consentTail: "(قانون حماية البيانات الشخصية في الإمارات والسعودية).", hp: "اترك هذا الحقل فارغًا", name: "الاسم الكامل", email: "البريد الإلكتروني للعمل", phone: "الهاتف", service: "الخدمة", choose: "اختر واحدًا", help: "كيف يمكننا مساعدتك؟", send: "أرسل الرسالة", sending: "جارٍ الإرسال…", orEmail: "أو راسلنا على", platformOpt: "منصة: جويا أو بزنس برين أو بيتو", other: "شيء آخر" },
    globalLine: "الخط الدولي",
  },
} as const;

/** Arabic names for shared site data (practices, sectors, platforms, company links). */
export const arNames: Record<string, string> = {
  // practices
  software: "تطوير البرمجيات", ai: "الذكاء الاصطناعي والأتمتة", cloud: "الحلول السحابية", security: "الأمن السيبراني", teams: "فرق عمل مخصصة عن بُعد",
  // sectors
  banking: "البنوك", government: "الحكومة", "real-estate": "العقارات", healthcare: "الرعاية الصحية", retail: "التجزئة والسلع الاستهلاكية", hospitality: "الضيافة", logistics: "الخدمات اللوجستية",
  // platforms
  Joya: "جويا", "Business Brain": "بزنس برين", Beto: "بيتو",
  // company links
  About: "من نحن", Leadership: "القيادة", "Partner programme": "برنامج الشركاء", Careers: "الوظائف", Insights: "رؤى", "Case studies": "دراسات الحالة", Contact: "تواصل معنا",
  // footer column titles + legal
  Services: "الخدمات", Platforms: "المنصات", Industries: "القطاعات", Company: "الشركة", Legal: "قانوني", Privacy: "الخصوصية", Terms: "الشروط", Cookies: "ملفات الارتباط",
};

export const arDesc: Record<string, string> = {
  Joya: "موظفة استقبال بالذكاء الاصطناعي وإنسان رقمي لكل مكتب استقبال",
  "Business Brain": "نظام تشغيل أعمال بالذكاء الاصطناعي للمبيعات والمالية والعمليات",
  Beto: "سحابة ذكاء اصطناعي خاصة، مستضافة في الخليج أو على خوادمك",
  software: "أنظمة ويب وجوال ومؤسسات بدعم كامل للعربية",
  ai: "وكلاء ذكاء اصطناعي بالعربية وبشر رقميون",
  cloud: "استضافة في مناطق الإمارات والسعودية",
  security: "اختبار ومراقبة وامتثال لقوانين حماية البيانات",
  teams: "مهندسون ومديرو مشاريع ومصممون ومحللو بيانات",
  About: "قصتنا ورؤيتنا وقيمنا", Leadership: "الفريق القيادي لجلف نكست", "Partner programme": "أعد البيع أو أحِل أو ابنِ معنا", Careers: "وظائف في دبي والرياض", Insights: "أدلة حول الذكاء الاصطناعي وحماية البيانات والسحابة",
};

/** Translate a shared label for the locale (falls back to English). */
export const tr = (label: string, locale: Locale) => (locale === "ar" ? arNames[label] ?? label : label);
