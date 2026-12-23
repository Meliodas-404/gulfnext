import type { IndustryTab } from "@/components/IndustryFeatures";

type Loc = "en" | "ar";
const img = (n: string) => `/img/pi-${n}.webp`;

export const piCopy = {
  joya: {
    en: { title: "Joya in your industry.", intro: "Pick your industry to see what Joya does at the front desk there.", tabs: "Industries" },
    ar: { title: "جويا في قطاعك.", intro: "اختر قطاعك لترى ما تقوم به جويا في مكتب الاستقبال لديك.", tabs: "القطاعات" },
  },
  bb: {
    en: { title: "Business Brain in your industry.", intro: "Pick your industry to see the modules and agents that run it.", tabs: "Industries" },
    ar: { title: "العقل التجاري في قطاعك.", intro: "اختر قطاعك لترى الوحدات والوكلاء الذين يديرونه.", tabs: "القطاعات" },
  },
  beto: {
    en: { title: "Beto in your industry.", intro: "Pick your industry to see how teams use private AI with their own data.", tabs: "Industries" },
    ar: { title: "بيتو في قطاعك.", intro: "اختر قطاعك لترى كيف تستخدم الفرق الذكاء الاصطناعي الخاص مع بياناتها.", tabs: "القطاعات" },
  },
};

export const joyaIndustries: Record<Loc, IndustryTab[]> = {
  en: [
    { id: "banking", label: "Banking", icon: "bank", lead: "Joya greets every customer in the branch, in Arabic or English, and sends them to the right counter.", features: [
      { t: "Queue tokens and counter routing", d: "Issues a token, asks the reason for the visit and routes the customer to the right counter.", img: img("joya-bank-queue-gn"), alt: "A customer taking a queue ticket from a Joya kiosk in a Dubai bank branch" },
      { t: "Product questions", d: "Answers questions on cards, accounts and loans from your approved product sheets.", img: img("joya-bank-products-gn"), alt: "Joya on a wall screen answering a customer's credit card question" },
      { t: "Account opening checklist", d: "Tells customers which documents to bring and checks their ID before they reach the desk.", img: img("joya-bank-onboarding-gn"), alt: "A customer scanning an ID card on a Joya tablet stand" },
    ] },
    { id: "education", label: "Education", icon: "education", lead: "Joya helps students, parents and visitors find answers across the campus.", features: [
      { t: "Admissions enquiries", d: "Explains programmes, entry requirements and deadlines to students and parents.", img: img("joya-edu-admissions-gn"), alt: "A student and her father talking to Joya at a university admissions hall" },
      { t: "Campus directions and events", d: "Shows the way to buildings and rooms, and shares today's events.", img: img("joya-edu-campus-gn"), alt: "A student asking Joya for directions in a university atrium" },
      { t: "Student services", d: "Answers questions on timetables, fees and services, and books appointments.", img: img("joya-edu-services-gn"), alt: "Two students checking their timetable with Joya" },
    ] },
    { id: "corporate", label: "Corporate", icon: "corporate", lead: "Joya runs your reception, so visitors are welcomed and staff are told right away.", features: [
      { t: "Visitor check in and badges", d: "Registers visitors, prints a badge and records the visit.", img: img("joya-corp-visitors-gn"), alt: "A business visitor checking in with Joya in a corporate lobby" },
      { t: "Meetings and host alerts", d: "Tells the host their guest has arrived and shows the guest to the right room.", img: img("joya-corp-meetings-gn"), alt: "Joya telling an executive which meeting room to go to" },
      { t: "HR and IT help point", d: "Answers everyday staff questions from your HR and IT policies.", img: img("joya-corp-helpdesk-gn"), alt: "An employee asking Joya a question at an office help point" },
    ] },
    { id: "government", label: "Government", icon: "gov", lead: "Joya guides citizens through services, with fewer return visits and shorter queues.", features: [
      { t: "Service guidance", d: "Explains each service and the documents needed, before the citizen reaches the counter.", img: img("joya-gov-guidance-gn"), alt: "A citizen asking Joya which documents he needs" },
      { t: "Tokens and appointments", d: "Issues tokens and books appointments for the right service counter.", img: img("joya-gov-tokens-gn"), alt: "A woman taking an appointment token from Joya" },
      { t: "Happiness feedback", d: "Collects a quick rating and comment as citizens leave.", img: img("joya-gov-feedback-gn"), alt: "A citizen rating the service on a Joya tablet" },
    ] },
  ],
  ar: [
    { id: "banking", label: "البنوك", icon: "bank", lead: "ترحب جويا بكل عميل في الفرع بالعربية أو الإنجليزية، وتوجهه إلى الشباك الصحيح.", features: [
      { t: "أرقام الانتظار وتوجيه العملاء", d: "تصدر رقم الانتظار وتسأل عن سبب الزيارة وتوجه العميل إلى الشباك المناسب.", img: img("joya-bank-queue-gn"), alt: "عميل يأخذ رقم انتظار من كشك جويا في فرع بنك بدبي" },
      { t: "أسئلة المنتجات", d: "تجيب عن أسئلة البطاقات والحسابات والقروض من نشرات المنتجات المعتمدة لديك.", img: img("joya-bank-products-gn"), alt: "جويا على شاشة جدارية تجيب عن سؤال عميلة حول بطاقة ائتمان" },
      { t: "قائمة فتح الحساب", d: "تخبر العملاء بالمستندات المطلوبة وتتحقق من هويتهم قبل الوصول إلى المكتب.", img: img("joya-bank-onboarding-gn"), alt: "عميل يمسح بطاقة هويته على حامل جويا اللوحي" },
    ] },
    { id: "education", label: "التعليم", icon: "education", lead: "تساعد جويا الطلاب وأولياء الأمور والزوار في العثور على الإجابات داخل الحرم.", features: [
      { t: "استفسارات القبول", d: "تشرح البرامج وشروط القبول والمواعيد النهائية للطلاب وأولياء الأمور.", img: img("joya-edu-admissions-gn"), alt: "طالبة ووالدها يتحدثان مع جويا في قاعة القبول" },
      { t: "الاتجاهات والفعاليات", d: "ترشد إلى المباني والقاعات وتعرض فعاليات اليوم.", img: img("joya-edu-campus-gn"), alt: "طالب يسأل جويا عن الاتجاهات في ردهة الجامعة" },
      { t: "خدمات الطلاب", d: "تجيب عن أسئلة الجداول والرسوم والخدمات وتحجز المواعيد.", img: img("joya-edu-services-gn"), alt: "طالبتان تراجعان جدولهما مع جويا" },
    ] },
    { id: "corporate", label: "الشركات", icon: "corporate", lead: "تدير جويا مكتب الاستقبال، فيُستقبل الزوار ويُبلَّغ الموظفون فوراً.", features: [
      { t: "تسجيل الزوار والبطاقات", d: "تسجل الزوار وتطبع بطاقة الزيارة وتوثق الزيارة.", img: img("joya-corp-visitors-gn"), alt: "زائر يسجل وصوله مع جويا في ردهة شركة" },
      { t: "الاجتماعات وتنبيه المضيف", d: "تبلغ المضيف بوصول ضيفه وترشد الضيف إلى القاعة الصحيحة.", img: img("joya-corp-meetings-gn"), alt: "جويا تخبر مسؤولاً بقاعة اجتماعه" },
      { t: "نقطة مساعدة الموارد البشرية والتقنية", d: "تجيب عن أسئلة الموظفين اليومية من سياسات الموارد البشرية والتقنية.", img: img("joya-corp-helpdesk-gn"), alt: "موظف يسأل جويا في نقطة المساعدة" },
    ] },
    { id: "government", label: "الجهات الحكومية", icon: "gov", lead: "ترشد جويا المتعاملين خلال الخدمات، فتقل الزيارات المتكررة ويقصر الانتظار.", features: [
      { t: "إرشاد الخدمات", d: "تشرح كل خدمة والمستندات المطلوبة قبل الوصول إلى الشباك.", img: img("joya-gov-guidance-gn"), alt: "متعامل يسأل جويا عن المستندات المطلوبة" },
      { t: "الأرقام والمواعيد", d: "تصدر أرقام الانتظار وتحجز المواعيد للشباك الصحيح.", img: img("joya-gov-tokens-gn"), alt: "امرأة تأخذ رقم موعد من جويا" },
      { t: "قياس السعادة", d: "تجمع تقييماً سريعاً وتعليقاً عند مغادرة المتعامل.", img: img("joya-gov-feedback-gn"), alt: "متعامل يقيّم الخدمة على جهاز جويا اللوحي" },
    ] },
  ],
};

export const bbIndustries: Record<Loc, IndustryTab[]> = {
  en: [
    { id: "retail", label: "Retail & FMCG", icon: "retail", lead: "One view of every store, with stock, sales and cash watched for you.", features: [
      { t: "Store sales at a glance", d: "Daily sales by store and team, with the best and weakest called out.", img: img("bb-retail-sales"), alt: "A retail owner checking store sales on Business Brain" },
      { t: "Stock that reorders itself", d: "Low stock alerts with a draft purchase order ready to approve.", img: img("bb-retail-stock"), alt: "A store manager reviewing low stock on a tablet in a stockroom" },
      { t: "Cash and collections", d: "Daily cash by branch, and reminders for overdue customer payments.", img: img("bb-retail-cash"), alt: "A finance lead reviewing branch cash on Business Brain" },
    ] },
    { id: "trading", label: "Trading & Distribution", icon: "trading", lead: "From order to delivery to payment, in one brain.", features: [
      { t: "Field sales on the phone", d: "Reps take orders, check stock and log visits from Business Field.", img: img("bb-trade-field"), alt: "A sales rep taking an order on his phone at a shop counter" },
      { t: "Deliveries and routes", d: "See every delivery and fix late ones before the customer calls.", img: img("bb-trade-delivery"), alt: "A dispatcher tracking deliveries at a Dubai warehouse" },
      { t: "Credit and receivables", d: "Credit limits checked on every order, with overdue accounts flagged.", img: img("bb-trade-credit"), alt: "An owner approving a credit request on his phone" },
    ] },
    { id: "manufacturing", label: "Manufacturing", icon: "manufacturing", lead: "Plan production, buy materials and track costs without spreadsheets.", features: [
      { t: "Production planning", d: "Turn orders into a production plan with materials checked first.", img: img("bb-mfg-plan"), alt: "A plant manager reviewing a production plan on a tablet" },
      { t: "Purchasing and suppliers", d: "Agents compare supplier quotes and draft orders for approval.", img: img("bb-mfg-purchase"), alt: "A purchasing officer comparing supplier quotes" },
      { t: "Cost and margin", d: "Know the real cost and margin of every product line.", img: img("bb-mfg-cost"), alt: "A finance team reviewing product margins" },
    ] },
    { id: "services", label: "Contracting & Services", icon: "contracting", lead: "Projects, people and billing in one place.", features: [
      { t: "Project tracking", d: "Progress, cost and issues for every site or project.", img: img("bb-svc-projects"), alt: "A project manager checking progress on a construction site" },
      { t: "Team and timesheets", d: "Who is working where, with hours logged from the phone.", img: img("bb-svc-team"), alt: "A site supervisor logging team hours on his phone" },
      { t: "Invoicing and VAT", d: "Invoices raised on milestones, with VAT ready books.", img: img("bb-svc-invoice"), alt: "An accountant preparing invoices in an office" },
    ] },
  ],
  ar: [
    { id: "retail", label: "التجزئة والسلع الاستهلاكية", icon: "retail", lead: "رؤية واحدة لكل متجر، مع مراقبة المخزون والمبيعات والنقد نيابة عنك.", features: [
      { t: "مبيعات المتاجر بنظرة", d: "المبيعات اليومية لكل متجر وفريق، مع إبراز الأفضل والأضعف.", img: img("bb-retail-sales"), alt: "مالك متجر يراجع المبيعات على العقل التجاري" },
      { t: "مخزون يعيد الطلب تلقائياً", d: "تنبيهات انخفاض المخزون مع أمر شراء جاهز للموافقة.", img: img("bb-retail-stock"), alt: "مدير متجر يراجع المخزون على جهاز لوحي" },
      { t: "النقد والتحصيل", d: "النقد اليومي لكل فرع وتذكيرات بالمدفوعات المتأخرة.", img: img("bb-retail-cash"), alt: "مسؤول مالي يراجع نقد الفروع" },
    ] },
    { id: "trading", label: "التجارة والتوزيع", icon: "trading", lead: "من الطلب إلى التوصيل إلى الدفع، في عقل واحد.", features: [
      { t: "المبيعات الميدانية على الجوال", d: "يأخذ المندوبون الطلبات ويتحققون من المخزون ويسجلون الزيارات.", img: img("bb-trade-field"), alt: "مندوب مبيعات يأخذ طلباً على جواله" },
      { t: "التوصيل والمسارات", d: "تابع كل شحنة وعالج المتأخر قبل أن يتصل العميل.", img: img("bb-trade-delivery"), alt: "منسق يتابع الشحنات في مستودع بدبي" },
      { t: "الائتمان والذمم", d: "التحقق من حد الائتمان في كل طلب وإبراز الحسابات المتأخرة.", img: img("bb-trade-credit"), alt: "مالك يوافق على طلب ائتمان من جواله" },
    ] },
    { id: "manufacturing", label: "التصنيع", icon: "manufacturing", lead: "خطط للإنتاج واشترِ المواد وتابع التكاليف دون جداول.", features: [
      { t: "تخطيط الإنتاج", d: "حوّل الطلبات إلى خطة إنتاج بعد التحقق من المواد.", img: img("bb-mfg-plan"), alt: "مدير مصنع يراجع خطة الإنتاج" },
      { t: "المشتريات والموردون", d: "يقارن الوكلاء عروض الموردين ويجهزون الطلبات للموافقة.", img: img("bb-mfg-purchase"), alt: "مسؤول مشتريات يقارن عروض الموردين" },
      { t: "التكلفة والهامش", d: "اعرف التكلفة الحقيقية وهامش كل خط إنتاج.", img: img("bb-mfg-cost"), alt: "فريق مالي يراجع هوامش المنتجات" },
    ] },
    { id: "services", label: "المقاولات والخدمات", icon: "contracting", lead: "المشاريع والفرق والفوترة في مكان واحد.", features: [
      { t: "متابعة المشاريع", d: "التقدم والتكلفة والمشكلات لكل موقع أو مشروع.", img: img("bb-svc-projects"), alt: "مدير مشروع يتابع التقدم في موقع بناء" },
      { t: "الفرق وساعات العمل", d: "من يعمل وأين، مع تسجيل الساعات من الجوال.", img: img("bb-svc-team"), alt: "مشرف موقع يسجل ساعات الفريق" },
      { t: "الفوترة وضريبة القيمة المضافة", d: "فواتير حسب المراحل ودفاتر جاهزة للضريبة.", img: img("bb-svc-invoice"), alt: "محاسب يجهز الفواتير" },
    ] },
  ],
};

export const betoIndustries: Record<Loc, IndustryTab[]> = {
  en: [
    { id: "banking", label: "Banking", icon: "bank", lead: "Private AI for banks, with customer data kept in country.", features: [
      { t: "Policy and procedure answers", d: "Staff ask in Arabic or English and get answers that cite the exact policy.", img: img("beto-bank-policy"), alt: "Bank staff using Beto to look up a policy" },
      { t: "Credit memo drafting", d: "First drafts of credit memos from the customer file, for an analyst to review.", img: img("beto-bank-credit"), alt: "A credit analyst reviewing a draft memo" },
      { t: "Compliance checks", d: "Check documents against KYC and AML rules before they go further.", img: img("beto-bank-compliance"), alt: "A compliance officer reviewing flagged documents" },
    ] },
    { id: "government", label: "Government", icon: "gov", lead: "Sovereign AI for public services, hosted in region.", features: [
      { t: "Regulation search", d: "Find the right circular or law and its exact clause in seconds.", img: img("beto-gov-search"), alt: "A government officer searching regulations with Beto" },
      { t: "Correspondence drafting", d: "Draft letters and replies in formal Arabic for review.", img: img("beto-gov-letters"), alt: "An officer reviewing a drafted Arabic letter" },
      { t: "Meeting summaries", d: "Minutes and action items from recorded meetings.", img: img("beto-gov-minutes"), alt: "A government team in a meeting with notes on screen" },
    ] },
    { id: "healthcare", label: "Healthcare", icon: "health", lead: "AI that helps clinical and admin teams, with patient data on site.", features: [
      { t: "Clinical guideline answers", d: "Nurses and doctors find the right protocol quickly.", img: img("beto-health-guides"), alt: "A nurse looking up a protocol on a tablet" },
      { t: "Discharge summaries", d: "Drafts from the patient record for the doctor to approve.", img: img("beto-health-discharge"), alt: "A doctor reviewing a discharge summary" },
      { t: "Insurance and claims", d: "Check claims against payer rules before submission.", img: img("beto-health-claims"), alt: "A hospital claims officer reviewing files" },
    ] },
    { id: "telecom", label: "Telecom", icon: "telecom", lead: "AI for network, care and sales teams on your own servers.", features: [
      { t: "Network operations help", d: "Engineers search runbooks and past incidents in plain words.", img: img("beto-tel-noc"), alt: "Network engineers in an operations centre" },
      { t: "Customer care assistant", d: "Agents get suggested answers and next steps during calls.", img: img("beto-tel-care"), alt: "A contact centre agent with suggested answers on screen" },
      { t: "Plan and offer analysis", d: "Compare plans and usage to shape the next offer.", img: img("beto-tel-offers"), alt: "A product team reviewing plan analysis" },
    ] },
  ],
  ar: [
    { id: "banking", label: "البنوك", icon: "bank", lead: "ذكاء اصطناعي خاص للبنوك مع بقاء بيانات العملاء داخل الدولة.", features: [
      { t: "إجابات السياسات والإجراءات", d: "يسأل الموظفون بالعربية أو الإنجليزية ويحصلون على إجابات تستشهد بالسياسة نفسها.", img: img("beto-bank-policy"), alt: "موظفو بنك يستخدمون بيتو للبحث عن سياسة" },
      { t: "صياغة مذكرات الائتمان", d: "مسودات أولى لمذكرات الائتمان من ملف العميل لمراجعة المحلل.", img: img("beto-bank-credit"), alt: "محلل ائتمان يراجع مسودة مذكرة" },
      { t: "فحوصات الامتثال", d: "مطابقة المستندات مع قواعد اعرف عميلك ومكافحة غسل الأموال.", img: img("beto-bank-compliance"), alt: "مسؤول امتثال يراجع مستندات" },
    ] },
    { id: "government", label: "الجهات الحكومية", icon: "gov", lead: "ذكاء اصطناعي سيادي للخدمات العامة، مستضاف داخل المنطقة.", features: [
      { t: "البحث في اللوائح", d: "اعثر على التعميم أو القانون الصحيح وبنده خلال ثوانٍ.", img: img("beto-gov-search"), alt: "موظف حكومي يبحث في اللوائح مع بيتو" },
      { t: "صياغة المراسلات", d: "مسودات خطابات وردود بالعربية الفصحى للمراجعة.", img: img("beto-gov-letters"), alt: "موظف يراجع خطاباً عربياً مسوداً" },
      { t: "ملخصات الاجتماعات", d: "محاضر وبنود عمل من الاجتماعات المسجلة.", img: img("beto-gov-minutes"), alt: "فريق حكومي في اجتماع" },
    ] },
    { id: "healthcare", label: "الرعاية الصحية", icon: "health", lead: "ذكاء اصطناعي يساعد الفرق السريرية والإدارية مع بقاء بيانات المرضى في الموقع.", features: [
      { t: "إجابات الإرشادات السريرية", d: "يجد الممرضون والأطباء البروتوكول الصحيح بسرعة.", img: img("beto-health-guides"), alt: "ممرضة تبحث عن بروتوكول على جهاز لوحي" },
      { t: "ملخصات الخروج", d: "مسودات من سجل المريض ليعتمدها الطبيب.", img: img("beto-health-discharge"), alt: "طبيب يراجع ملخص خروج" },
      { t: "التأمين والمطالبات", d: "مطابقة المطالبات مع قواعد الجهة الدافعة قبل الإرسال.", img: img("beto-health-claims"), alt: "مسؤول مطالبات يراجع الملفات" },
    ] },
    { id: "telecom", label: "الاتصالات", icon: "telecom", lead: "ذكاء اصطناعي لفرق الشبكة والخدمة والمبيعات على خوادمك.", features: [
      { t: "دعم عمليات الشبكة", d: "يبحث المهندسون في أدلة التشغيل والحوادث السابقة بلغة بسيطة.", img: img("beto-tel-noc"), alt: "مهندسو شبكة في مركز العمليات" },
      { t: "مساعد خدمة العملاء", d: "يحصل الموظفون على إجابات مقترحة وخطوات تالية أثناء المكالمة.", img: img("beto-tel-care"), alt: "موظف مركز اتصال مع إجابات مقترحة" },
      { t: "تحليل الباقات والعروض", d: "قارن الباقات والاستخدام لتصميم العرض التالي.", img: img("beto-tel-offers"), alt: "فريق منتجات يراجع تحليل الباقات" },
    ] },
  ],
};
