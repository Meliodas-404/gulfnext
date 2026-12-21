/** Content for the five service detail pages at /services/<id> (EN and AR). */
export type ServiceId = "software" | "ai" | "cloud" | "security" | "teams";
type Loc = "en" | "ar";

export type ServicePage = {
  name: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDesc: string;
  highlights: { t: string; d: string; points: string[]; img: string; alt: string }[];
  capabilities: { t: string; d: string }[];
  tech: string[];
  products: ("joya" | "business-brain" | "beto")[];
  industries: string[];
  faqs: { q: string; a: string }[];
};

const im = (n: string) => `/img/svc-${n}.webp`;

export const serviceIds: ServiceId[] = ["software", "ai", "cloud", "security", "teams"];

export const services: Record<Loc, Record<ServiceId, ServicePage>> = {
  en: {
    software: {
      name: "Software development",
      title: "Software that speaks your market.",
      lead: "Web, mobile and enterprise systems designed in Arabic and English from day one, and connected to the national services your customers already use.",
      metaTitle: "Software Development in the UAE and KSA",
      metaDesc: "Bilingual web, mobile and enterprise software for GCC organisations, integrated with UAE Pass, Nafath, payments and e invoicing.",
      highlights: [
        { t: "Bilingual from the first screen", d: "We design every screen in Arabic and English together, so right to left layouts feel native rather than mirrored.", points: ["Arabic and English UX writing", "Right to left layouts and typography", "Hijri and Gregorian dates, local number formats"], img: im("software-rtl"), alt: "Two phones showing the same app in Arabic and in English" },
        { t: "Connected to the systems you rely on", d: "Your new software talks to the platforms already in place, using official APIs where they exist.", points: ["UAE Pass and Nafath sign in", "Local payment gateways and e invoicing", "SAP, Oracle, Dynamics and Salesforce"], img: im("software-integrate"), alt: "A developer working on an integration flow between systems" },
        { t: "Modernise without stopping the business", d: "We move older systems to modern stacks step by step, keeping operations running while each part is replaced.", points: ["Assessment of the current system", "Phased migration plan", "Data migration and testing"], img: im("software-modern"), alt: "An old desktop computer beside a modern laptop running a web app" },
      ],
      capabilities: [
        { t: "Web and mobile apps", d: "Customer and staff apps for iOS, Android and the web." },
        { t: "ERP and CRM platforms", d: "Implementation, customisation and integration." },
        { t: "Ecommerce and portals", d: "Stores, self service portals and booking systems." },
        { t: "API and system integration", d: "Connecting new and existing systems reliably." },
        { t: "UX and UI design", d: "Research, design systems and prototypes in both languages." },
        { t: "Legacy modernisation", d: "Moving older systems to maintainable modern stacks." },
      ],
      tech: ["TypeScript", "React", "Next.js", "Node.js", "Flutter", "React Native", "Swift", "Kotlin", ".NET", "Laravel", "PostgreSQL"],
      products: ["business-brain", "joya"],
      industries: ["banking", "government", "retail", "real-estate"],
      faqs: [
        { q: "Can you work with our existing systems?", a: "Yes. We integrate with SAP, Oracle, Microsoft Dynamics, Salesforce, UAE Pass, Nafath and national e invoicing systems, using their official APIs where available." },
        { q: "Who owns the code?", a: "You do. The IP for work we build for you is yours, and we sign an NDA before details are shared." },
        { q: "How do projects start?", a: "With a short discovery to agree scope, then either a fixed quote or a time and material plan." },
      ],
    },
    ai: {
      name: "AI & automation",
      title: "AI that works in Arabic.",
      lead: "Agents, digital humans and automations trained on your own content, fluent in Gulf Arabic and English, and deployed where your data is allowed to live.",
      metaTitle: "Arabic AI and Automation for GCC Enterprises",
      metaDesc: "Arabic AI agents, digital humans, document AI and workflow automation, deployed in region or on your own servers.",
      highlights: [
        { t: "Agents and copilots for your teams", d: "Assistants that read your documents and systems, draft work and suggest next steps, with a person approving the action.", points: ["Answers that cite your own sources", "Drafts of emails, reports and replies", "Human approval before anything is sent"], img: im("ai-agents"), alt: "An employee working with an AI assistant drafting a reply" },
        { t: "Arabic documents, read and understood", d: "Turn scanned forms, IDs and letters into structured data your systems can use.", points: ["Arabic and English OCR", "Field extraction and validation", "Speech to text for calls and meetings"], img: im("ai-ocr"), alt: "Arabic paper documents being scanned with extracted fields on a monitor" },
        { t: "Automation that removes repetitive work", d: "Workflows that move data between systems and handle routine steps, with clear logs of what ran.", points: ["Process mapping with your team", "Automated hand offs between systems", "Dashboards to track volumes and exceptions"], img: im("ai-automation"), alt: "An analyst watching automated workflow steps on a dashboard" },
      ],
      capabilities: [
        { t: "AI agents and copilots", d: "Assistants for staff and customers, grounded in your content." },
        { t: "Digital humans and kiosks", d: "Front desk experiences with Joya, in Arabic and English." },
        { t: "Arabic NLP, OCR and speech", d: "Understanding Gulf Arabic text, documents and voice." },
        { t: "Workflow automation", d: "Robotic process automation for routine back office steps." },
        { t: "Predictive analytics", d: "Forecasts for demand, risk and operations." },
        { t: "Private LLM deployment", d: "Models running in region or on premise with Beto." },
      ],
      tech: ["Python", "PyTorch", "Vector search", "Retrieval augmented generation", "Speech to text", "OCR", "Kubernetes", "GPU servers"],
      products: ["joya", "beto", "business-brain"],
      industries: ["banking", "government", "healthcare", "hospitality"],
      faqs: [
        { q: "Does it understand Gulf dialects?", a: "We tune and test for Emirati, Saudi and wider Gulf Arabic as well as Modern Standard Arabic and English." },
        { q: "Where does our data go?", a: "It stays in region or on your own servers. We can run private models with Beto so nothing leaves your environment." },
        { q: "How do we start?", a: "With a pilot on one use case and your own content, measured against agreed goals before any wider rollout." },
      ],
    },
    cloud: {
      name: "Cloud solutions",
      title: "Cloud that stays in region.",
      lead: "Move to UAE or KSA cloud regions, or to private servers, with costs, uptime and data residency kept under control.",
      metaTitle: "Cloud Migration and Hosting in the UAE and KSA",
      metaDesc: "Cloud migration, DevOps, Kubernetes and cost control with UAE and KSA data residency, or on your own servers.",
      highlights: [
        { t: "Migration with a plan", d: "We assess what you run today, choose the right target and move workloads in planned waves.", points: ["Current state assessment", "Target architecture and landing zone", "Wave based migration and cut over"], img: im("cloud-migrate"), alt: "Two engineers planning a cloud migration on a whiteboard" },
        { t: "DevOps that ships safely", d: "Automated pipelines, containers and monitoring, so releases are frequent and predictable.", points: ["CI/CD pipelines", "Kubernetes and containers", "Monitoring, logging and alerts"], img: im("cloud-devops"), alt: "A DevOps engineer watching a deployment pipeline" },
        { t: "Costs you can see and control", d: "Clear reporting on what each team and service costs, with right sizing and reserved capacity where it pays off.", points: ["Cost reporting by team and service", "Right sizing and scheduling", "Budgets and alerts"], img: im("cloud-finops"), alt: "Finance and IT leads reviewing cloud costs" },
      ],
      capabilities: [
        { t: "Cloud migration", d: "From data centre or another cloud to in region hosting." },
        { t: "UAE and KSA data residency", d: "Architectures that keep regulated data in country." },
        { t: "DevOps and CI/CD", d: "Pipelines, infrastructure as code and release automation." },
        { t: "Kubernetes and containers", d: "Container platforms that are secure and easy to operate." },
        { t: "Private GPU infrastructure", d: "On premise or hosted GPU capacity for AI workloads." },
        { t: "FinOps and cost control", d: "Visibility and savings on cloud spend." },
      ],
      tech: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "CI/CD pipelines", "Prometheus", "Grafana"],
      products: ["beto"],
      industries: ["banking", "government", "healthcare", "logistics"],
      faqs: [
        { q: "Can our data stay in the UAE or KSA?", a: "Yes. We design for UAE or KSA cloud regions, or for your own servers, in line with UAE and KSA PDPL." },
        { q: "Will migration cause downtime?", a: "We plan cut overs in waves and agree maintenance windows with you in advance." },
        { q: "Can you run it after migration?", a: "Yes, under a maintenance and support agreement with monitoring and agreed response times." },
      ],
    },
    security: {
      name: "Cybersecurity",
      title: "Security you can prove.",
      lead: "Assess, protect and monitor your systems, and keep the evidence ready for regulators and auditors.",
      metaTitle: "Cybersecurity Services for GCC Organisations",
      metaDesc: "Security assessments, penetration testing, monitoring and compliance support aligned with UAE IA, NCA ECC and PDPL.",
      highlights: [
        { t: "Find the gaps before attackers do", d: "Assessments and penetration tests on your applications, cloud and networks, with clear and prioritised fixes.", points: ["Web, mobile and API testing", "Cloud and network reviews", "Retesting after fixes"], img: im("security-pentest"), alt: "A security tester working at screens with terminal windows" },
        { t: "Monitoring that catches what matters", d: "Security monitoring that collects the right signals and escalates real incidents to your team.", points: ["Log collection and alert tuning", "Triage and escalation", "Incident response playbooks"], img: im("security-soc"), alt: "A security analyst triaging alerts on three monitors" },
        { t: "Compliance with evidence ready", d: "Controls mapped to the frameworks you report on, with evidence packs prepared for each review.", points: ["UAE IA and NCA ECC mapping", "UAE and KSA PDPL readiness", "Evidence packs for audits"], img: im("security-compliance"), alt: "A compliance officer and auditor reviewing an evidence binder" },
      ],
      capabilities: [
        { t: "Security assessments", d: "A clear view of your current risks and priorities." },
        { t: "Penetration testing", d: "Testing applications, APIs, cloud and networks." },
        { t: "Security monitoring (SOC)", d: "Detection, triage and escalation of incidents." },
        { t: "PDPL and NCA compliance", d: "Gap analysis, controls and evidence." },
        { t: "Identity and access (IAM)", d: "Single sign on, roles and access reviews." },
        { t: "Incident response", d: "Playbooks and support when something goes wrong." },
      ],
      tech: ["SIEM", "EDR", "WAF", "IAM and SSO", "Vulnerability scanning", "Cloud security posture", "Encryption"],
      products: ["beto"],
      industries: ["banking", "government", "healthcare"],
      faqs: [
        { q: "Which frameworks do you work with?", a: "UAE IA, NCA ECC and UAE and KSA PDPL, plus international standards your auditors ask for." },
        { q: "Do you fix what you find?", a: "We report clear fixes and can help your team implement them, then retest." },
        { q: "Is testing done safely?", a: "Yes. Scope, timing and rules of engagement are agreed in writing before any test starts." },
      ],
    },
    teams: {
      name: "Dedicated remote teams",
      title: "Your team, extended.",
      lead: "Specialists who join your sprints, your tools and your working hours. You lead the work; we handle hiring, onboarding and retention.",
      metaTitle: "Dedicated Remote Engineering Teams for the GCC",
      metaDesc: "Dedicated engineers, designers, project managers and data specialists who work only on your product, in your tools and hours.",
      highlights: [
        { t: "Engineers inside your sprints", d: "Developers who work only on your product, attend your ceremonies and use your repositories and tools.", points: ["Frontend, backend and mobile", "Your process and tools", "Overlap with Gulf working hours"], img: im("teams-engineers"), alt: "Two engineers pair programming at one desk" },
        { t: "Design and data specialists", d: "Add the skills you need, when you need them, without a long hiring cycle.", points: ["UI and UX designers", "Data and BI specialists", "QA and DevOps engineers"], img: im("teams-design"), alt: "A designer sketching app wireframes on a tablet" },
        { t: "Hiring and retention handled", d: "We recruit, onboard and support the team, and replace people quickly if needed.", points: ["Profiles shared for your approval", "Structured onboarding", "A named delivery manager"], img: im("teams-managed"), alt: "A manager onboarding a new engineer" },
      ],
      capabilities: [
        { t: "Software engineers", d: "Frontend, backend, full stack and mobile." },
        { t: "Project managers", d: "Delivery leads who keep scope and timelines clear." },
        { t: "UI and UX designers", d: "Bilingual product design and research." },
        { t: "Data and BI specialists", d: "Pipelines, dashboards and reporting." },
        { t: "QA engineers", d: "Manual and automated testing." },
        { t: "DevOps engineers", d: "Pipelines, infrastructure and monitoring." },
      ],
      tech: ["Jira", "GitHub", "GitLab", "Figma", "Slack", "Microsoft Teams", "Agile and Scrum"],
      products: ["business-brain"],
      industries: ["banking", "retail", "logistics", "real-estate"],
      faqs: [
        { q: "Do they work only on our product?", a: "Yes. A dedicated team works only on your product, in your tools and sprints." },
        { q: "Can we interview the team?", a: "Yes. We share profiles and you approve each person before they join." },
        { q: "How is it billed?", a: "Monthly, per team member, under a clear service agreement." },
      ],
    },
  },
  ar: {
    software: {
      name: "تطوير البرمجيات",
      title: "برمجيات تتحدث لغة سوقك.",
      lead: "أنظمة ويب وجوال ومؤسسات مصممة بالعربية والإنجليزية منذ اليوم الأول، ومرتبطة بالخدمات الوطنية التي يستخدمها عملاؤك.",
      metaTitle: "تطوير البرمجيات في الإمارات والسعودية",
      metaDesc: "برمجيات ويب وجوال ومؤسسات ثنائية اللغة لجهات الخليج، مرتبطة بالهوية الرقمية ونفاذ والمدفوعات والفوترة الإلكترونية.",
      highlights: [
        { t: "ثنائية اللغة من أول شاشة", d: "نصمم كل شاشة بالعربية والإنجليزية معاً، فتبدو واجهات اليمين إلى اليسار أصيلة لا معكوسة.", points: ["كتابة تجربة المستخدم بالعربية والإنجليزية", "تخطيطات وخطوط من اليمين إلى اليسار", "التاريخ الهجري والميلادي والأرقام المحلية"], img: im("software-rtl"), alt: "هاتفان يعرضان التطبيق نفسه بالعربية والإنجليزية" },
        { t: "مرتبطة بالأنظمة التي تعتمد عليها", d: "تتواصل برمجياتك الجديدة مع المنصات القائمة باستخدام الواجهات الرسمية حيثما توفرت.", points: ["تسجيل الدخول بالهوية الرقمية ونفاذ", "بوابات الدفع المحلية والفوترة الإلكترونية", "SAP وOracle وDynamics وSalesforce"], img: im("software-integrate"), alt: "مطور يعمل على ربط الأنظمة" },
        { t: "تحديث دون إيقاف العمل", d: "ننقل الأنظمة القديمة إلى تقنيات حديثة خطوة بخطوة مع استمرار التشغيل.", points: ["تقييم النظام الحالي", "خطة ترحيل على مراحل", "ترحيل البيانات واختبارها"], img: im("software-modern"), alt: "حاسوب قديم بجوار حاسوب محمول حديث" },
      ],
      capabilities: [
        { t: "تطبيقات الويب والجوال", d: "تطبيقات للعملاء والموظفين على iOS وAndroid والويب." },
        { t: "أنظمة ERP وCRM", d: "التنفيذ والتخصيص والتكامل." },
        { t: "التجارة الإلكترونية والبوابات", d: "متاجر وبوابات خدمة ذاتية وأنظمة حجز." },
        { t: "الواجهات البرمجية والتكامل", d: "ربط الأنظمة الجديدة والقائمة بموثوقية." },
        { t: "تصميم تجربة وواجهة المستخدم", d: "أبحاث وأنظمة تصميم ونماذج أولية باللغتين." },
        { t: "تحديث الأنظمة القديمة", d: "نقل الأنظمة القديمة إلى تقنيات حديثة قابلة للصيانة." },
      ],
      tech: ["TypeScript", "React", "Next.js", "Node.js", "Flutter", "React Native", "Swift", "Kotlin", ".NET", "Laravel", "PostgreSQL"],
      products: ["business-brain", "joya"],
      industries: ["banking", "government", "retail", "real-estate"],
      faqs: [
        { q: "هل تعملون مع أنظمتنا الحالية؟", a: "نعم. نتكامل مع SAP وOracle وMicrosoft Dynamics وSalesforce والهوية الرقمية ونفاذ وأنظمة الفوترة الإلكترونية الوطنية عبر واجهاتها الرسمية حيثما توفرت." },
        { q: "لمن تعود ملكية الشيفرة؟", a: "لك. الملكية الفكرية لما نبنيه لك تعود إليك، ونوقع اتفاقية عدم إفصاح قبل مشاركة التفاصيل." },
        { q: "كيف تبدأ المشاريع؟", a: "بمرحلة استكشاف قصيرة لتحديد النطاق، ثم عرض سعر ثابت أو خطة بالوقت والمواد." },
      ],
    },
    ai: {
      name: "الذكاء الاصطناعي والأتمتة",
      title: "ذكاء اصطناعي يعمل بالعربية.",
      lead: "وكلاء وبشر رقميون وأتمتة مدربة على محتواك، تتقن اللهجة الخليجية والإنجليزية، وتعمل حيث يُسمح لبياناتك أن تكون.",
      metaTitle: "الذكاء الاصطناعي العربي والأتمتة لمؤسسات الخليج",
      metaDesc: "وكلاء ذكاء اصطناعي بالعربية وبشر رقميون وذكاء المستندات وأتمتة سير العمل، داخل المنطقة أو على خوادمك.",
      highlights: [
        { t: "وكلاء ومساعدون لفرقك", d: "مساعدون يقرؤون مستنداتك وأنظمتك ويجهزون العمل ويقترحون الخطوات التالية، مع موافقة شخص على الإجراء.", points: ["إجابات تستشهد بمصادرك", "مسودات رسائل وتقارير وردود", "موافقة بشرية قبل الإرسال"], img: im("ai-agents"), alt: "موظف يعمل مع مساعد ذكاء اصطناعي يجهز رداً" },
        { t: "مستندات عربية مقروءة ومفهومة", d: "حوّل النماذج الممسوحة والهويات والخطابات إلى بيانات منظمة تستخدمها أنظمتك.", points: ["التعرف الضوئي بالعربية والإنجليزية", "استخراج الحقول والتحقق منها", "تحويل الكلام إلى نص للمكالمات والاجتماعات"], img: im("ai-ocr"), alt: "مستندات عربية تُمسح وتظهر حقولها على الشاشة" },
        { t: "أتمتة تزيل العمل المتكرر", d: "سير عمل ينقل البيانات بين الأنظمة وينجز الخطوات الروتينية مع سجلات واضحة.", points: ["رسم العمليات مع فريقك", "تسليم آلي بين الأنظمة", "لوحات لمتابعة الأحجام والاستثناءات"], img: im("ai-automation"), alt: "محلل يتابع خطوات سير عمل مؤتمت" },
      ],
      capabilities: [
        { t: "الوكلاء والمساعدون", d: "مساعدون للموظفين والعملاء مبنيون على محتواك." },
        { t: "البشر الرقميون والأكشاك", d: "تجارب استقبال مع جويا بالعربية والإنجليزية." },
        { t: "معالجة العربية والتعرف الضوئي والكلام", d: "فهم النصوص والمستندات والصوت باللهجة الخليجية." },
        { t: "أتمتة سير العمل", d: "أتمتة الخطوات الروتينية في المكاتب الخلفية." },
        { t: "التحليلات التنبؤية", d: "توقعات للطلب والمخاطر والعمليات." },
        { t: "نشر نماذج لغوية خاصة", d: "نماذج تعمل داخل المنطقة أو في مقرك مع بيتو." },
      ],
      tech: ["Python", "PyTorch", "البحث المتجهي", "التوليد المعزز بالاسترجاع", "تحويل الكلام إلى نص", "التعرف الضوئي", "Kubernetes", "خوادم GPU"],
      products: ["joya", "beto", "business-brain"],
      industries: ["banking", "government", "healthcare", "hospitality"],
      faqs: [
        { q: "هل يفهم اللهجات الخليجية؟", a: "نضبط ونختبر على اللهجة الإماراتية والسعودية والخليجية عموماً، وعلى الفصحى والإنجليزية." },
        { q: "أين تذهب بياناتنا؟", a: "تبقى داخل المنطقة أو على خوادمك. ويمكننا تشغيل نماذج خاصة مع بيتو فلا يغادر شيء بيئتك." },
        { q: "كيف نبدأ؟", a: "بتجربة على حالة استخدام واحدة ومحتواك، تُقاس بأهداف متفق عليها قبل أي توسع." },
      ],
    },
    cloud: {
      name: "الحلول السحابية",
      title: "سحابة تبقى داخل المنطقة.",
      lead: "انتقل إلى مناطق السحابة في الإمارات أو السعودية أو إلى خوادم خاصة، مع التحكم في التكاليف والتوافر وإقامة البيانات.",
      metaTitle: "الترحيل والاستضافة السحابية في الإمارات والسعودية",
      metaDesc: "ترحيل سحابي وDevOps وKubernetes وضبط التكاليف مع إقامة البيانات في الإمارات والسعودية أو على خوادمك.",
      highlights: [
        { t: "ترحيل وفق خطة", d: "نقيّم ما تشغله اليوم ونختار الوجهة المناسبة وننقل الأحمال على دفعات مخططة.", points: ["تقييم الوضع الحالي", "البنية المستهدفة ومنطقة الهبوط", "ترحيل على دفعات وتحويل منظم"], img: im("cloud-migrate"), alt: "مهندسان يخططان لترحيل سحابي" },
        { t: "DevOps يطلق بأمان", d: "خطوط آلية وحاويات ومراقبة لإصدارات متكررة ومتوقعة.", points: ["خطوط CI/CD", "Kubernetes والحاويات", "المراقبة والسجلات والتنبيهات"], img: im("cloud-devops"), alt: "مهندس DevOps يتابع خط النشر" },
        { t: "تكاليف واضحة وتحت السيطرة", d: "تقارير واضحة عن تكلفة كل فريق وخدمة، مع تحجيم مناسب وسعة محجوزة حين تكون مجدية.", points: ["تقارير التكلفة حسب الفريق والخدمة", "التحجيم والجدولة", "الميزانيات والتنبيهات"], img: im("cloud-finops"), alt: "قادة المالية والتقنية يراجعون تكاليف السحابة" },
      ],
      capabilities: [
        { t: "الترحيل السحابي", d: "من مركز البيانات أو سحابة أخرى إلى استضافة داخل المنطقة." },
        { t: "إقامة البيانات في الإمارات والسعودية", d: "بنى تبقي البيانات المنظمة داخل الدولة." },
        { t: "DevOps وCI/CD", d: "خطوط وبنية تحتية كشيفرة وأتمتة الإصدارات." },
        { t: "Kubernetes والحاويات", d: "منصات حاويات آمنة وسهلة التشغيل." },
        { t: "بنية GPU خاصة", d: "سعة GPU في مقرك أو مستضافة لأحمال الذكاء الاصطناعي." },
        { t: "إدارة التكاليف السحابية", d: "وضوح ووفورات في الإنفاق السحابي." },
      ],
      tech: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "CI/CD", "Prometheus", "Grafana"],
      products: ["beto"],
      industries: ["banking", "government", "healthcare", "logistics"],
      faqs: [
        { q: "هل يمكن أن تبقى بياناتنا في الإمارات أو السعودية؟", a: "نعم. نصمم لمناطق السحابة في الإمارات أو السعودية أو لخوادمك، بما يتوافق مع قوانين حماية البيانات في البلدين." },
        { q: "هل يسبب الترحيل توقفاً؟", a: "نخطط للتحويل على دفعات ونتفق معك مسبقاً على نوافذ الصيانة." },
        { q: "هل تشغلونها بعد الترحيل؟", a: "نعم، ضمن اتفاقية صيانة ودعم مع مراقبة وأوقات استجابة متفق عليها." },
      ],
    },
    security: {
      name: "الأمن السيبراني",
      title: "أمن يمكنك إثباته.",
      lead: "قيّم أنظمتك واحمها وراقبها، واجعل الأدلة جاهزة للجهات التنظيمية والمدققين.",
      metaTitle: "خدمات الأمن السيبراني لجهات الخليج",
      metaDesc: "تقييمات أمنية واختبارات اختراق ومراقبة ودعم الامتثال بما يتوافق مع معايير الإمارات والضوابط الأساسية للأمن السيبراني وقوانين حماية البيانات.",
      highlights: [
        { t: "اكتشف الثغرات قبل المهاجمين", d: "تقييمات واختبارات اختراق لتطبيقاتك وسحابتك وشبكاتك مع إصلاحات واضحة ومرتبة حسب الأولوية.", points: ["اختبار الويب والجوال والواجهات البرمجية", "مراجعة السحابة والشبكات", "إعادة الاختبار بعد الإصلاح"], img: im("security-pentest"), alt: "مختبر أمني يعمل على شاشات" },
        { t: "مراقبة تلتقط ما يهم", d: "مراقبة أمنية تجمع الإشارات الصحيحة وتصعّد الحوادث الحقيقية إلى فريقك.", points: ["جمع السجلات وضبط التنبيهات", "الفرز والتصعيد", "أدلة الاستجابة للحوادث"], img: im("security-soc"), alt: "محللة أمن تفرز التنبيهات" },
        { t: "امتثال بأدلة جاهزة", d: "ضوابط مرتبطة بالأطر التي ترفع تقاريرك إليها، مع حزم أدلة لكل مراجعة.", points: ["مطابقة معايير الإمارات والضوابط الأساسية", "الجاهزية لقوانين حماية البيانات", "حزم أدلة للتدقيق"], img: im("security-compliance"), alt: "مسؤول امتثال ومدقق يراجعان ملف الأدلة" },
      ],
      capabilities: [
        { t: "التقييمات الأمنية", d: "صورة واضحة للمخاطر والأولويات الحالية." },
        { t: "اختبار الاختراق", d: "اختبار التطبيقات والواجهات والسحابة والشبكات." },
        { t: "المراقبة الأمنية", d: "الرصد والفرز والتصعيد للحوادث." },
        { t: "الامتثال لقوانين البيانات والضوابط الوطنية", d: "تحليل الفجوات والضوابط والأدلة." },
        { t: "إدارة الهوية والوصول", d: "الدخول الموحد والأدوار ومراجعات الوصول." },
        { t: "الاستجابة للحوادث", d: "أدلة ودعم عند وقوع حادث." },
      ],
      tech: ["SIEM", "EDR", "WAF", "الهوية والدخول الموحد", "فحص الثغرات", "وضع أمن السحابة", "التشفير"],
      products: ["beto"],
      industries: ["banking", "government", "healthcare"],
      faqs: [
        { q: "مع أي أطر تعملون؟", a: "معايير الإمارات لأمن المعلومات والضوابط الأساسية للأمن السيبراني وقوانين حماية البيانات في البلدين، إضافة إلى المعايير الدولية التي يطلبها مدققوك." },
        { q: "هل تصلحون ما تجدونه؟", a: "نقدم إصلاحات واضحة ويمكننا مساعدة فريقك في تنفيذها ثم نعيد الاختبار." },
        { q: "هل يتم الاختبار بأمان؟", a: "نعم. يُتفق كتابياً على النطاق والتوقيت وقواعد العمل قبل بدء أي اختبار." },
      ],
    },
    teams: {
      name: "فرق مخصصة عن بُعد",
      title: "فريقك، بحجم أكبر.",
      lead: "متخصصون ينضمون إلى دوراتك وأدواتك وساعات عملك. أنت تقود العمل، ونحن نتولى التوظيف والإعداد والاحتفاظ.",
      metaTitle: "فرق هندسية مخصصة عن بُعد لدول الخليج",
      metaDesc: "مهندسون ومصممون ومديرو مشاريع ومتخصصو بيانات يعملون على منتجك وحده، بأدواتك وفي ساعات عملك.",
      highlights: [
        { t: "مهندسون داخل دوراتك", d: "مطورون يعملون على منتجك وحده ويحضرون اجتماعاتك ويستخدمون مستودعاتك وأدواتك.", points: ["الواجهات والخوادم والجوال", "عمليتك وأدواتك", "تداخل مع ساعات العمل في الخليج"], img: im("teams-engineers"), alt: "مهندسان يبرمجان معاً على مكتب واحد" },
        { t: "متخصصو التصميم والبيانات", d: "أضف المهارات التي تحتاجها حين تحتاجها دون دورة توظيف طويلة.", points: ["مصممو تجربة وواجهة المستخدم", "متخصصو البيانات وذكاء الأعمال", "مهندسو الجودة وDevOps"], img: im("teams-design"), alt: "مصممة ترسم نماذج تطبيق على جهاز لوحي" },
        { t: "التوظيف والاحتفاظ علينا", d: "نوظف الفريق ونجهزه وندعمه، ونستبدل الأفراد بسرعة عند الحاجة.", points: ["ملفات تُعرض لموافقتك", "إعداد منظم", "مدير تسليم مسمى"], img: im("teams-managed"), alt: "مدير يستقبل مهندساً جديداً" },
      ],
      capabilities: [
        { t: "مهندسو البرمجيات", d: "الواجهات والخوادم والتطوير الشامل والجوال." },
        { t: "مديرو المشاريع", d: "قادة تسليم يحافظون على وضوح النطاق والجدول." },
        { t: "مصممو تجربة وواجهة المستخدم", d: "تصميم وأبحاث منتجات ثنائية اللغة." },
        { t: "متخصصو البيانات وذكاء الأعمال", d: "خطوط بيانات ولوحات وتقارير." },
        { t: "مهندسو الجودة", d: "اختبار يدوي وآلي." },
        { t: "مهندسو DevOps", d: "الخطوط والبنية التحتية والمراقبة." },
      ],
      tech: ["Jira", "GitHub", "GitLab", "Figma", "Slack", "Microsoft Teams", "Agile وScrum"],
      products: ["business-brain"],
      industries: ["banking", "retail", "logistics", "real-estate"],
      faqs: [
        { q: "هل يعملون على منتجنا فقط؟", a: "نعم. الفريق المخصص يعمل على منتجك وحده، بأدواتك ودوراتك." },
        { q: "هل يمكننا مقابلة الفريق؟", a: "نعم. نشارك الملفات وتوافق على كل شخص قبل انضمامه." },
        { q: "كيف تتم الفوترة؟", a: "شهرياً لكل عضو في الفريق، ضمن اتفاقية خدمة واضحة." },
      ],
    },
  },
};
