import { sectors } from "@/lib/site";

export type SectorId = (typeof sectors)[number]["id"];
export type Fit = { label: string; href: string };

export const S = {
  software: { label: "Software development", href: "/services#software" },
  ai: { label: "AI & automation", href: "/services#ai" },
  cloud: { label: "Cloud solutions", href: "/services#cloud" },
  security: { label: "Cybersecurity", href: "/services#security" },
  teams: { label: "Dedicated remote teams", href: "/services#teams" },
  joya: { label: "Joya", href: "/platforms/joya" },
  bb: { label: "Business Brain", href: "/platforms/business-brain" },
  beto: { label: "Beto", href: "/platforms/beto" },
} satisfies Record<string, Fit>;

export type Profile = {
  reg?: string;
  headline: string;
  intro: string;
  problems: string[];
  /** What we build for this sector: title + one line. */
  solutions: { t: string; d: string }[];
  fit: Fit[];
  img: string;
  alt: string;
  /** A GCC scene of the sector in action (shown beside the challenge). */
  scene: { src: string; alt: string };
  /** A platform or product visual (shown with the services and platforms). */
  product: { src: string; alt: string; contain?: boolean };
  caseStudy?: string;
  faqs: { q: string; a: string }[];
};

/** One profile per sector. Each powers its own page at /industries/<id>. */
export const profiles: Record<SectorId, Profile> = {
  banking: {
    reg: "CBUAE · SAMA",
    headline: "Digital banking that stays in country.",
    intro: "Banks need fast Arabic service and digital channels while meeting strict cloud and data rules.",
    problems: ["Keeping customer data in country under CBUAE and SAMA rules", "Slow onboarding from paper based KYC", "Branch queues and repetitive service questions", "Proving security controls to auditors"],
    solutions: [
      { t: "Digital onboarding", d: "Arabic first onboarding and KYC flows linked to UAE Pass and Nafath." },
      { t: "Private AI for banking", d: "Assistants and document search that run on in country infrastructure with Beto." },
      { t: "Branch and contact centre", d: "Joya at branches and on chat to answer routine questions and route customers." },
      { t: "Security and compliance", d: "Assessments, monitoring and evidence packs for regulator and audit reviews." },
    ],
    scene: { src: "/img/sector-banking.webp", alt: "An Emirati customer using a digital banking kiosk in a Dubai bank branch" },
    product: { src: "/img/beto-run-dc.webp", alt: "Private AI running on in country servers" },
    fit: [S.ai, S.security, S.cloud, S.beto, S.joya],
    img: "/img/industries-banking.webp", alt: "Glass bank building above a Gulf city skyline at night",
    faqs: [
      { q: "Can banking data stay inside the UAE or KSA?", a: "Yes. We host in UAE or KSA cloud regions or on your own servers, designed around CBUAE and SAMA cloud requirements." },
      { q: "Do you integrate with core banking systems?", a: "Yes, through their official APIs and integration layers. We scope each integration with your IT and security teams first." },
    ],
  },
  government: {
    reg: "TDRA · DGA",
    headline: "Arabic first services for citizens.",
    intro: "Government entities are moving services online and need Arabic first channels that meet national standards.",
    problems: ["Citizen services that still depend on counters and calls", "Legacy systems that do not share data", "Arabic documents that are hard to search", "National security and hosting requirements"],
    solutions: [
      { t: "Digital service portals", d: "Bilingual, accessible portals and apps for citizen and business services." },
      { t: "Integration and modernisation", d: "Connect legacy systems and move them to secure, in region hosting." },
      { t: "Arabic document AI", d: "Search, classify and summarise Arabic documents on private infrastructure." },
      { t: "Service centres", d: "Joya digital humans that guide visitors and reduce queues." },
    ],
    scene: { src: "/img/sector-government.webp", alt: "A Saudi citizen using a smart government service kiosk in Riyadh" },
    product: { src: "/img/joya-deploy-kiosk.webp", alt: "Joya on a service centre kiosk" },
    fit: [S.software, S.ai, S.security, S.joya, S.beto],
    img: "/img/ind-government.webp", alt: "Government building in a Gulf city",
    faqs: [
      { q: "Do you meet national hosting and security standards?", a: "We design for UAE IA, NCA ECC and in country hosting, and work with your security team on the controls you need." },
      { q: "Can your AI run without sending data abroad?", a: "Yes. With Beto, models run on in region or on premise infrastructure that you control." },
    ],
  },
  "real-estate": {
    reg: "RERA · REGA",
    headline: "Never miss a buyer again.",
    intro: "Developers and brokers handle high enquiry volumes and long sales cycles across many channels.",
    problems: ["Leads lost between portals, calls and WhatsApp", "Sales and finance data spread across tools", "Slow replies to buyer questions in Arabic and English", "Manual reporting for management"],
    solutions: [
      { t: "Lead capture and CRM", d: "One pipeline for portal, web, call and WhatsApp leads." },
      { t: "Sales assistants", d: "Joya answers buyer questions in Arabic and English, day and night." },
      { t: "One view of the business", d: "Business Brain joins sales, finance and project data in one place." },
      { t: "Customer apps", d: "Buyer and tenant apps for payments, documents and requests." },
    ],
    scene: { src: "/img/sector-real-estate.webp", alt: "A Gulf couple and a sales advisor beside a tower model in a Dubai sales gallery" },
    product: { src: "/img/bb-shot-command.webp", alt: "Business Brain dashboard with live sales and cash", contain: true },
    fit: [S.software, S.ai, S.joya, S.bb],
    img: "/img/ind-real-estate.webp", alt: "Modern residential towers in a Gulf city",
    faqs: [
      { q: "Can you connect property portals and WhatsApp?", a: "Yes. We bring leads from your channels into one CRM so no enquiry is lost." },
      { q: "Do you build sales centre experiences?", a: "Yes. Joya can greet visitors on screens and kiosks and hand qualified leads to your team." },
    ],
  },
  healthcare: {
    reg: "DHA · MOH · NPHIES",
    headline: "Less waiting, safer patient data.",
    intro: "Hospitals and clinics must protect patient data while reducing waiting times and admin work.",
    problems: ["Front desk load from bookings and routine questions", "Claims and records that depend on manual entry", "Patient data that must stay protected and in region", "Systems that do not connect to national platforms"],
    solutions: [
      { t: "Patient front door", d: "Joya handles check in, directions and routine questions in Arabic and English." },
      { t: "Integration", d: "Connect clinical and billing systems, including national platforms where required." },
      { t: "Private AI", d: "Summaries and document search that keep patient data on in region infrastructure." },
      { t: "Security", d: "Assessments and monitoring designed for health data protection." },
    ],
    scene: { src: "/img/sector-healthcare.webp", alt: "An Emirati nurse helping a patient use a self check in screen in Abu Dhabi" },
    product: { src: "/img/joya-deploy-kiosk.webp", alt: "Joya guiding visitors at a reception kiosk" },
    fit: [S.software, S.ai, S.security, S.cloud, S.joya, S.beto],
    img: "/img/ind-healthcare.webp", alt: "Hospital reception and care setting",
    faqs: [
      { q: "How do you protect patient data?", a: "Patient data stays in UAE or KSA regions or on your servers, with encryption, access controls and audit logs." },
      { q: "Can you integrate with our hospital systems?", a: "Yes, through standard interfaces and vendor APIs. We plan each integration with your clinical and IT teams." },
    ],
  },
  retail: {
    reg: "FTA VAT · ZATCA",
    headline: "One view of stock, sales and customers.",
    intro: "Retail and FMCG teams need one view of stock, sales and customers across stores and online.",
    problems: ["Stock and sales data split across systems", "E invoicing and VAT obligations", "Online and in store channels that do not connect", "Slow, manual reporting"],
    solutions: [
      { t: "Bilingual commerce", d: "Arabic and English storefronts and apps connected to your stock." },
      { t: "E invoicing", d: "ZATCA and FTA ready invoicing built into your sales flow." },
      { t: "Business Brain", d: "Live sales, stock and cash across branches, with alerts and Arabic answers." },
      { t: "Cloud and integration", d: "Connect POS, ERP and delivery partners on reliable in region cloud." },
    ],
    scene: { src: "/img/sector-retail.webp", alt: "A shopper paying at a boutique counter in a Dubai mall while staff check stock" },
    product: { src: "/img/bb-shot-command.webp", alt: "Business Brain dashboard with branch sales and stock", contain: true },
    fit: [S.software, S.cloud, S.ai, S.bb],
    img: "/img/ind-retail.webp", alt: "Retail store interior with shelves of products",
    faqs: [
      { q: "Do you support ZATCA e invoicing?", a: "Yes. We build e invoicing into your sales and finance flows so invoices meet the required format." },
      { q: "Can we see all branches in one place?", a: "Yes. Business Brain brings sales, stock and cash from every branch into one live view." },
    ],
  },
  hospitality: {
    reg: "DET · MT",
    headline: "Guest service in every language, all day.",
    intro: "Hotels and venues want consistent guest service around the clock, in the guest's own language.",
    problems: ["Front desks stretched at peak hours", "Repeated guest questions across channels", "Guest data spread across separate systems", "Service quality that varies by shift"],
    solutions: [
      { t: "Joya concierge", d: "A digital concierge for check in, room service and local tips." },
      { t: "Guest messaging", d: "One assistant across web chat and messaging, in Arabic and English." },
      { t: "Connected operations", d: "Link PMS, POS and booking systems so teams see one guest record." },
      { t: "Performance view", d: "Business Brain tracks revenue, occupancy and costs in one place." },
    ],
    scene: { src: "/img/sector-hospitality.webp", alt: "A guest checking in with a digital concierge screen at a Dubai hotel" },
    product: { src: "/img/joya-kiosk-lobby.webp", alt: "Joya concierge in a hotel lobby" },
    fit: [S.ai, S.software, S.joya, S.bb],
    img: "/img/ind-hospitality.webp", alt: "Reception of a luxury hotel lobby in Dubai with Arabic screens and marble desks",
    faqs: [
      { q: "Can Joya work at our front desk and online?", a: "Yes. The same Joya runs on lobby screens, kiosks and your website chat." },
      { q: "Does it connect to our property management system?", a: "We integrate with your PMS through its available APIs, scoped during discovery." },
    ],
  },
  logistics: {
    headline: "Faster planning, live visibility.",
    intro: "Logistics and supply chain operators depend on planning speed and live visibility of fleets and shipments.",
    problems: ["Dispatch planning done by hand", "Little live visibility of vehicles and shipments", "Data spread across warehouse, fleet and finance tools", "Operations that must keep running around the clock"],
    solutions: [
      { t: "AI route planning", d: "Plan daily routes automatically and re plan when conditions change." },
      { t: "Live tracking", d: "One view of vehicles, shipments and exceptions for your control room." },
      { t: "Integration", d: "Connect warehouse, fleet and finance systems on in region cloud." },
      { t: "Dedicated teams", d: "Engineers who join your team to keep improving the platform." },
    ],
    scene: { src: "/img/sector-logistics.webp", alt: "An operations manager in front of route map screens in a Jebel Ali control room" },
    product: { src: "/img/case-control-room.webp", alt: "Logistics control room with live route maps" },
    fit: [S.ai, S.software, S.cloud, S.teams, S.bb],
    img: "/img/case-port.webp", alt: "Container port at dusk",
    caseStudy: "/case-studies/ai-dispatch-routing-uae",
    faqs: [
      { q: "Have you built route planning before?", a: "Yes. Our AI dispatch routing case study shows how a UAE logistics operator cut planning time." },
      { q: "Can it connect to our fleet and warehouse systems?", a: "Yes, through their APIs or data exports, scoped with your operations team." },
    ],
  },
};
