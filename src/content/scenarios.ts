import type { Scenario, Device } from "@/components/ScenarioPlayer";

type Loc = "en" | "ar";

export const playerLabels = {
  en: { tabs: "Scenarios", devices: "Device", replay: "Replay conversation", note: "Illustrative scenarios. Names and figures are examples.", assistant: "ASSISTANT" },
  ar: { tabs: "السيناريوهات", devices: "الجهاز", replay: "إعادة تشغيل المحادثة", note: "سيناريوهات توضيحية. الأسماء والأرقام أمثلة.", assistant: "المساعد" },
};

export const joyaDevices: Record<Loc, { id: Device; label: string }[]> = {
  en: [{ id: "kiosk", label: "Kiosk" }, { id: "tabletop", label: "Tabletop" }, { id: "mobile", label: "Mobile" }],
  ar: [{ id: "kiosk", label: "كشك" }, { id: "tabletop", label: "شاشة مكتبية" }, { id: "mobile", label: "الجوال" }],
};

/** Which uniform Joya wears in each place. */
export const joyaUniforms: Record<string, string> = {
  hospital: "/img/joya-gcc-government.webp", bank: "/img/joya-gcc-bank.webp", university: "/img/joya-gcc-tradeshow.webp", hotel: "/img/joya-gcc-hotel.webp", gov: "/img/joya-gcc-government.webp",
};

export const joyaCopy = {
  en: { title: "See Joya at work.", intro: "Pick a device, then a place. Watch how Joya greets and helps a visitor there." },
  ar: { title: "شاهد جويا أثناء العمل.", intro: "اختر الجهاز ثم المكان، وشاهد كيف ترحب جويا بالزائر وتساعده." },
};

export const joyaScenarios: Record<Loc, Scenario[]> = {
  en: [
    { id: "hospital", icon: "hospital", title: "Hospital", desc: "Check in, departments and wait times", img: "/img/sector-healthcare.webp", alt: "Hospital reception", place: "HOSPITAL RECEPTION",
      messages: [{ from: "ai", text: "مرحباً. Hello. Do you have an appointment today?" }, { from: "user", text: "Yes, cardiology at 10:30." }, { from: "ai", text: "You are checked in. Cardiology is on floor 2, follow the blue line.", sub: "Expected wait about 10 minutes" }, { from: "event", text: "Token C 014 printed" }] },
    { id: "bank", icon: "bank", title: "Bank", desc: "Tokens, counter routing and product advice", img: "/img/sector-banking-gn.webp", alt: "Bank branch hall", place: "BANK BRANCH",
      messages: [{ from: "ai", text: "Welcome. How can I help you today?" }, { from: "user", text: "I want to open a savings account." }, { from: "ai", text: "Please bring your Emirates ID. Counter 3 handles new accounts." }, { from: "event", text: "Token A 027 for counter 3" }] },
    { id: "university", icon: "university", title: "University", desc: "Admissions, campus directions and events", img: "/img/pg-careers.webp", alt: "University campus hall", place: "UNIVERSITY CAMPUS",
      messages: [{ from: "ai", text: "Welcome to campus. What are you looking for?" }, { from: "user", text: "Where is the admissions office?" }, { from: "ai", text: "Building B, ground floor. It is open until 4 pm today." }, { from: "event", text: "Map sent to your phone" }] },
    { id: "hotel", icon: "hotel", title: "Hotel", desc: "Check in, room service and local tips", img: "/img/sector-hospitality.webp", alt: "Hotel lobby", place: "HOTEL LOBBY",
      messages: [{ from: "ai", text: "مرحباً بك. Welcome. Do you have a reservation?" }, { from: "user", text: "Yes, under Al Mansoori." }, { from: "ai", text: "Found it. Two nights, sea view. Your key card is ready at the desk." }, { from: "event", text: "Check in complete" }] },
    { id: "gov", icon: "gov", title: "Government", desc: "Document checklists and service guidance", img: "/img/sector-government.webp", alt: "Government service centre", place: "SERVICE CENTRE",
      messages: [{ from: "ai", text: "Welcome. Which service do you need today?" }, { from: "user", text: "Renewing a trade licence." }, { from: "ai", text: "You need the current licence, tenancy contract and ID. Counter 5." }, { from: "event", text: "Checklist sent by SMS" }] },
  ],
  ar: [
    { id: "hospital", icon: "hospital", title: "المستشفى", desc: "تسجيل الوصول والأقسام وأوقات الانتظار", img: "/img/sector-healthcare.webp", alt: "استقبال المستشفى", place: "استقبال المستشفى",
      messages: [{ from: "ai", text: "مرحباً. هل لديك موعد اليوم؟" }, { from: "user", text: "نعم، قسم القلب الساعة ١٠:٣٠." }, { from: "ai", text: "تم تسجيل وصولك. قسم القلب في الطابق الثاني، اتبع الخط الأزرق.", sub: "الانتظار المتوقع نحو ١٠ دقائق" }, { from: "event", text: "تمت طباعة الرقم C 014" }] },
    { id: "bank", icon: "bank", title: "البنك", desc: "أرقام الانتظار وتوجيه العملاء ونصائح المنتجات", img: "/img/sector-banking-gn.webp", alt: "قاعة فرع البنك", place: "فرع البنك",
      messages: [{ from: "ai", text: "أهلاً بك. كيف أقدر أساعدك اليوم؟" }, { from: "user", text: "أريد فتح حساب توفير." }, { from: "ai", text: "أحضر الهوية الإماراتية من فضلك. الشباك ٣ مخصص للحسابات الجديدة." }, { from: "event", text: "الرقم A 027 للشباك ٣" }] },
    { id: "university", icon: "university", title: "الجامعة", desc: "القبول والاتجاهات داخل الحرم والفعاليات", img: "/img/pg-careers.webp", alt: "قاعة في الحرم الجامعي", place: "الحرم الجامعي",
      messages: [{ from: "ai", text: "أهلاً بك في الحرم الجامعي. عمّ تبحث؟" }, { from: "user", text: "أين مكتب القبول؟" }, { from: "ai", text: "المبنى B، الطابق الأرضي. مفتوح حتى الساعة ٤ عصراً اليوم." }, { from: "event", text: "أُرسلت الخريطة إلى جوالك" }] },
    { id: "hotel", icon: "hotel", title: "الفندق", desc: "تسجيل الوصول وخدمة الغرف ونصائح محلية", img: "/img/sector-hospitality.webp", alt: "ردهة الفندق", place: "ردهة الفندق",
      messages: [{ from: "ai", text: "مرحباً بك. هل لديك حجز؟" }, { from: "user", text: "نعم، باسم المنصوري." }, { from: "ai", text: "وجدته. ليلتان بإطلالة بحرية. بطاقة الغرفة جاهزة لدى المكتب." }, { from: "event", text: "اكتمل تسجيل الوصول" }] },
    { id: "gov", icon: "gov", title: "الجهات الحكومية", desc: "قوائم المستندات وإرشادات الخدمات", img: "/img/sector-government.webp", alt: "مركز خدمات حكومي", place: "مركز الخدمات",
      messages: [{ from: "ai", text: "أهلاً بك. أي خدمة تحتاج اليوم؟" }, { from: "user", text: "تجديد الرخصة التجارية." }, { from: "ai", text: "تحتاج الرخصة الحالية وعقد الإيجار والهوية. الشباك ٥." }, { from: "event", text: "أُرسلت القائمة برسالة نصية" }] },
  ],
};

export const bbCopy = {
  en: { title: "Your business, in a conversation.", intro: "Business Brain keeps an eye on the business for you. The Watchtower spots what matters and the assistant tells you, so you can run the company and still enjoy your life." },
  ar: { title: "عملك في محادثة.", intro: "يراقب العقل التجاري عملك نيابة عنك. يرصد برج المراقبة ما يهم ويخبرك المساعد، لتدير شركتك وتستمتع بحياتك." },
};

export const bbScenarios: Record<Loc, Scenario[]> = {
  en: [
    { id: "meeting", icon: "calendar", title: "Ready for the meeting", desc: "Reminders with the numbers you need", img: "/img/bb-shot-home.webp", alt: "Business Brain home screen", place: "TODAY, 1:30 PM",
      messages: [{ from: "ai", text: "You have a meeting with the board at 2 pm. Your KPI pack is ready." }, { from: "user", text: "Summarise it for me." }, { from: "ai", text: "Revenue is ahead of plan, collections are slower, two suppliers need approval.", sub: "Pack opened on your phone" }] },
    { id: "sales", icon: "sales", title: "Sales in two days", desc: "Ask in plain words, get the full picture", img: "/img/bb-watchtower.webp", alt: "Business Brain Watchtower", place: "ASK",
      messages: [{ from: "user", text: "What were my sales in the last two days?" }, { from: "ai", text: "AED 1,000 in total. Riyadh branch was lowest, Dubai was highest. Team A closed the most sales." }, { from: "ai", text: "Do you want to appreciate Team A?" }, { from: "user", text: "Yes." }, { from: "event", text: "Appreciation email sent to Team A" }] },
    { id: "stock", icon: "stock", title: "Low stock, handled", desc: "Agents propose, you approve", img: "/img/bb-shot-agents.webp", alt: "Business Brain agents", place: "WATCHTOWER",
      messages: [{ from: "ai", text: "Three items will run out this week at the Jeddah store." }, { from: "ai", text: "I drafted a purchase order with your usual supplier. Approve?" }, { from: "user", text: "Approve." }, { from: "event", text: "Purchase order sent" }] },
  ],
  ar: [
    { id: "meeting", icon: "calendar", title: "جاهز للاجتماع", desc: "تذكيرات مع الأرقام التي تحتاجها", img: "/img/bb-shot-home.webp", alt: "الشاشة الرئيسية للعقل التجاري", place: "اليوم ١:٣٠ مساءً",
      messages: [{ from: "ai", text: "لديك اجتماع مع مجلس الإدارة الساعة ٢ ظهراً. تقرير مؤشرات الأداء جاهز." }, { from: "user", text: "لخّصه لي." }, { from: "ai", text: "الإيرادات أعلى من الخطة، والتحصيل أبطأ، ومورّدان ينتظران الموافقة.", sub: "فُتح التقرير على جوالك" }] },
    { id: "sales", icon: "sales", title: "المبيعات في يومين", desc: "اسأل بكلمات بسيطة واحصل على الصورة كاملة", img: "/img/bb-watchtower.webp", alt: "برج المراقبة في العقل التجاري", place: "اسأل",
      messages: [{ from: "user", text: "كم كانت مبيعاتي في آخر يومين؟" }, { from: "ai", text: "١٬٠٠٠ درهم إجمالاً. فرع الرياض الأقل ودبي الأعلى. الفريق A حقق أكبر عدد من المبيعات." }, { from: "ai", text: "هل تريد شكر الفريق A؟" }, { from: "user", text: "نعم." }, { from: "event", text: "أُرسلت رسالة شكر إلى الفريق A" }] },
    { id: "stock", icon: "stock", title: "نقص المخزون تحت السيطرة", desc: "الوكلاء يقترحون وأنت توافق", img: "/img/bb-shot-agents.webp", alt: "وكلاء العقل التجاري", place: "برج المراقبة",
      messages: [{ from: "ai", text: "ثلاثة أصناف ستنفد هذا الأسبوع في متجر جدة." }, { from: "ai", text: "جهّزت أمر شراء مع المورّد المعتاد. هل توافق؟" }, { from: "user", text: "موافق." }, { from: "event", text: "أُرسل أمر الشراء" }] },
  ],
};

export const betoCopy = {
  en: { title: "Private AI, in your teams' hands.", intro: "Pick a team and see how people ask Beto questions and get answers with sources, while the data stays in region." },
  ar: { title: "ذكاء اصطناعي خاص بين أيدي فرقك.", intro: "اختر فريقاً وشاهد كيف يسأل الموظفون بيتو ويحصلون على إجابات مع المصادر، بينما تبقى البيانات داخل المنطقة." },
};

export const betoScenarios: Record<Loc, Scenario[]> = {
  en: [
    { id: "bank", icon: "bank", title: "Banking", desc: "Policy answers for branch staff", img: "/img/beto-ind-bank.webp", alt: "Bank operations team", place: "BANK · COMPLIANCE",
      messages: [{ from: "user", text: "What is our limit for cash deposits without extra checks?" }, { from: "ai", text: "The limit and the checks are set in section 4.2 of the KYC policy.", sub: "Source: KYC Policy, section 4.2" }, { from: "event", text: "Data stays on your servers" }] },
    { id: "gov", icon: "gov", title: "Government", desc: "Find the right regulation fast", img: "/img/beto-ind-gov.webp", alt: "Government office", place: "GOVERNMENT · SERVICES",
      messages: [{ from: "user", text: "Summarise the new procurement circular in Arabic." }, { from: "ai", text: "ملخص التعميم: ثلاث نقاط رئيسية حول عتبات الشراء والموافقات.", sub: "Source: Procurement circular" }, { from: "event", text: "Hosted in region" }] },
    { id: "health", icon: "health", title: "Healthcare", desc: "Clinical guidelines at hand", img: "/img/beto-ind-health.webp", alt: "Hospital team", place: "HOSPITAL · CLINICAL",
      messages: [{ from: "user", text: "Which discharge checklist do we use for day surgery?" }, { from: "ai", text: "The day surgery checklist, version 3, with five steps before discharge.", sub: "Source: Nursing handbook" }, { from: "event", text: "Patient data never leaves the hospital" }] },
  ],
  ar: [
    { id: "bank", icon: "bank", title: "البنوك", desc: "إجابات السياسات لموظفي الفروع", img: "/img/beto-ind-bank.webp", alt: "فريق عمليات البنك", place: "البنك · الامتثال",
      messages: [{ from: "user", text: "ما حد الإيداع النقدي دون تحقق إضافي؟" }, { from: "ai", text: "الحد والإجراءات محددة في البند ٤٫٢ من سياسة اعرف عميلك.", sub: "المصدر: سياسة اعرف عميلك، البند ٤٫٢" }, { from: "event", text: "تبقى البيانات على خوادمك" }] },
    { id: "gov", icon: "gov", title: "الجهات الحكومية", desc: "اعثر على اللائحة الصحيحة بسرعة", img: "/img/beto-ind-gov.webp", alt: "مكتب حكومي", place: "الحكومة · الخدمات",
      messages: [{ from: "user", text: "لخّص تعميم المشتريات الجديد." }, { from: "ai", text: "ثلاث نقاط رئيسية حول عتبات الشراء والموافقات.", sub: "المصدر: تعميم المشتريات" }, { from: "event", text: "مستضاف داخل المنطقة" }] },
    { id: "health", icon: "health", title: "الرعاية الصحية", desc: "الإرشادات السريرية في متناولك", img: "/img/beto-ind-health.webp", alt: "فريق المستشفى", place: "المستشفى · السريري",
      messages: [{ from: "user", text: "ما قائمة الخروج المستخدمة لجراحة اليوم الواحد؟" }, { from: "ai", text: "قائمة جراحة اليوم الواحد، الإصدار ٣، بخمس خطوات قبل الخروج.", sub: "المصدر: دليل التمريض" }, { from: "event", text: "بيانات المرضى لا تغادر المستشفى" }] },
  ],
};

import type { WatchtowerCopy } from "@/components/WatchtowerDemo";

export const watchtower: Record<Loc, WatchtowerCopy> = {
  en: {
    title: "Last week's sales, in ten seconds.",
    intro: "A CEO opens Watchtower on Sunday morning. The week is already summed up: what sold, where it dipped and what needs attention. A follow up question is one line in chat.",
    note: "Illustrative example. Branch names and figures are not real data.",
    steps: ["Open Watchtower", "Read the week", "Ask a question", "Act on it"],
    tabWatch: "Watchtower", tabAsk: "Ask", head: "WATCHTOWER · ALL BRANCHES", range: "Last 7 days",
    kpis: [
      { label: "Sales", value: "AED 1.24M", delta: "8% vs prior week", up: true },
      { label: "Orders", value: "3,412", delta: "5% vs prior week", up: true },
      { label: "Cash collected", value: "AED 0.98M", delta: "3% vs prior week", up: false },
    ],
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], values: [152, 168, 171, 184, 139, 205, 221], chartLabel: "Daily sales, AED thousands",
    branchesTitle: "Sales by branch", branches: [
      { name: "Dubai", share: 92, delta: "+14%", up: true },
      { name: "Abu Dhabi", share: 74, delta: "+9%", up: true },
      { name: "Riyadh", share: 58, delta: "−6%", up: false },
      { name: "Jeddah", share: 46, delta: "+2%", up: true },
    ],
    alertsTitle: "Needs your attention", alerts: [
      { kind: "down", text: "Riyadh fell 18% on Thursday. Two promoters were off shift." },
      { kind: "stock", text: "Three best sellers will run out in Jeddah by Tuesday." },
    ],
    ceo: "CEO", assistant: "BUSINESS BRAIN",
    chat: [
      { from: "user", text: "How were sales last week?" },
      { from: "ai", text: "AED 1.24M, up 8% on the week before. Dubai led with +14%. Riyadh was the only branch down, mostly on Thursday. Team A in Dubai closed the most orders." },
      { from: "user", text: "Thank Team A, and fix the Jeddah stock." },
      { from: "event", text: "Thank you note sent to Team A" },
      { from: "event", text: "Purchase order for Jeddah sent for your approval" },
    ],
  },
  ar: {
    title: "مبيعات الأسبوع الماضي في عشر ثوانٍ.",
    intro: "يفتح الرئيس التنفيذي برج المراقبة صباح الأحد، فيجد الأسبوع ملخصاً: ما الذي بيع، وأين انخفضت المبيعات، وما الذي يحتاج إلى انتباهه. والسؤال التالي سطر واحد في المحادثة.",
    note: "مثال توضيحي. أسماء الفروع والأرقام ليست بيانات حقيقية.",
    steps: ["افتح برج المراقبة", "اقرأ الأسبوع", "اطرح سؤالاً", "اتخذ إجراءً"],
    tabWatch: "برج المراقبة", tabAsk: "اسأل", head: "برج المراقبة · جميع الفروع", range: "آخر ٧ أيام",
    kpis: [
      { label: "المبيعات", value: "١٫٢٤ مليون درهم", delta: "٨٪ عن الأسبوع السابق", up: true },
      { label: "الطلبات", value: "٣٬٤١٢", delta: "٥٪ عن الأسبوع السابق", up: true },
      { label: "النقد المحصل", value: "٠٫٩٨ مليون درهم", delta: "٣٪ عن الأسبوع السابق", up: false },
    ],
    days: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], values: [152, 168, 171, 184, 139, 205, 221], chartLabel: "المبيعات اليومية بآلاف الدراهم",
    branchesTitle: "المبيعات حسب الفرع", branches: [
      { name: "دبي", share: 92, delta: "+١٤٪", up: true },
      { name: "أبوظبي", share: 74, delta: "+٩٪", up: true },
      { name: "الرياض", share: 58, delta: "−٦٪", up: false },
      { name: "جدة", share: 46, delta: "+٢٪", up: true },
    ],
    alertsTitle: "يحتاج إلى انتباهك", alerts: [
      { kind: "down", text: "انخفضت مبيعات الرياض ١٨٪ يوم الخميس بسبب غياب مندوبَين." },
      { kind: "stock", text: "ثلاثة أصناف من الأكثر مبيعاً ستنفد في جدة بحلول الثلاثاء." },
    ],
    ceo: "الرئيس التنفيذي", assistant: "العقل التجاري",
    chat: [
      { from: "user", text: "كيف كانت المبيعات الأسبوع الماضي؟" },
      { from: "ai", text: "١٫٢٤ مليون درهم، بزيادة ٨٪ عن الأسبوع السابق. تصدّرت دبي بزيادة ١٤٪، والرياض الفرع الوحيد المنخفض، خاصة يوم الخميس. الفريق A في دبي أنجز أكبر عدد من الطلبات." },
      { from: "user", text: "اشكر الفريق A، وعالج مخزون جدة." },
      { from: "event", text: "أُرسلت رسالة شكر إلى الفريق A" },
      { from: "event", text: "أُرسل أمر شراء لجدة بانتظار موافقتك" },
    ],
  },
};

import type { WatchtowerRealCopy } from "@/components/WatchtowerReal";

export const watchtowerReal: Record<Loc, WatchtowerRealCopy> = {
  en: {
    title: "Your whole business, live in one Watchtower.",
    intro: "This is the real Business Brain Watchtower. One live map of every branch, shop and rep, what needs action now, today\u2019s numbers and the leaders, with a feed of every order and collection as it happens. Then ask a question or decide from your phone.",
    note: "Screens from the Business Brain Watchtower demo. It runs on simulated activity: business units, shops, people and figures are invented.",
    steps: ["Watch it live", "Read the business", "Ask the Brain", "Decide on the go"],
    tabWatch: "Watch Tower", tabAsk: "Ask Brain",
    spots: ["What needs action now: cash, claims, credit, check ins", "Today across the company: orders, cash, dealers, stops", "Leaders: the best sales reps, managers and delivery", "The live map: every shop, rep and branch as it happens", "The live feed: every order, check in and collection"],
    live: "Live · Watchtower", light: "Light", dark: "Dark",
    phoneAsk: "Ask in Arabic or English. Answers come from your own ledger.",
    phoneAct: "Decisions waiting for you, ready to approve from the phone.",
  },
  ar: {
    title: "عملك كله مباشرة في برج مراقبة واحد.",
    intro: "هذا هو برج مراقبة العقل التجاري الحقيقي. خريطة حية لكل فرع ومتجر ومندوب، وما يحتاج إلى إجراء الآن، وأرقام اليوم والمتصدرون، مع سجل لكل طلب وتحصيل لحظة حدوثه. ثم اسأل أو قرّر من جوالك.",
    note: "شاشات من النسخة التجريبية لبرج مراقبة العقل التجاري. تعمل على نشاط محاكى: الوحدات والمتاجر والأشخاص والأرقام غير حقيقية.",
    steps: ["شاهده مباشرة", "اقرأ وضع العمل", "اسأل العقل", "قرّر أينما كنت"],
    tabWatch: "برج المراقبة", tabAsk: "اسأل العقل",
    spots: ["ما يحتاج إلى إجراء الآن: النقد والمطالبات والائتمان والحضور", "اليوم في الشركة كلها: الطلبات والنقد والموزعون والزيارات", "المتصدرون: أفضل المندوبين والمديرين والتوصيل", "الخريطة الحية: كل متجر ومندوب وفرع لحظة بلحظة", "السجل الحي: كل طلب وحضور وتحصيل"],
    live: "مباشر · برج المراقبة", light: "فاتح", dark: "داكن",
    phoneAsk: "اسأل بالعربية أو الإنجليزية، والإجابات من دفاترك.",
    phoneAct: "قرارات بانتظارك، جاهزة للموافقة من الجوال.",
  },
};
