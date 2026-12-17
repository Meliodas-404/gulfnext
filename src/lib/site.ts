/**
 * Single source of truth for contact details and brand facts (change them here only).
 * Per the Dec 17 change brief: one email, one global phone line, no placeholder local numbers,
 * no WhatsApp until the number is confirmed on WhatsApp.
 */
export const site = {
  name: "GulfNext Digital",
  legalName: "GulfNext Digital LLC FZ",
  tagline: "Engineering what's next",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://gulfnext.vercel.app").replace(/\/$/, ""),
  description: "AI, software, cloud and security for GCC enterprises, in Arabic and English, with data kept in the Gulf.",
  email: "info@gulfnextdigital.com",
  phone: "+1 (646) 255-3729",
  phoneHref: "tel:+16462553729",
  phoneLabel: "Global line",
  /** Set to "https://wa.me/16462553729" once the number is confirmed on WhatsApp. */
  whatsapp: null as string | null,
  offices: [
    { city: "Dubai", country: "United Arab Emirates", countryCode: "AE", line: "Business Bay, Dubai, UAE", hours: "Monday to Friday, 9:00 to 18:00 GST" },
    { city: "Riyadh", country: "Saudi Arabia", countryCode: "SA", line: "King Fahd Road, Riyadh, KSA", hours: "Sunday to Thursday, 9:00 to 18:00 AST" },
  ],
};

/** Official social profiles, in the order the brief requires. */
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/gulfnext-digital/" },
  { label: "Facebook", href: "https://www.facebook.com/gulfnextdigital/" },
  { label: "Instagram", href: "https://www.instagram.com/gulfnext.digital/" },
  { label: "YouTube", href: "https://www.youtube.com/@GulfNextDigital" },
  { label: "X (Twitter)", href: "https://x.com/gulfnextdigital" },
] as const;

/** One shared sector list, used everywhere (home, footer, nav, /industries). */
export const sectors = [
  { id: "banking", name: "Banking" },
  { id: "government", name: "Government" },
  { id: "real-estate", name: "Real estate" },
  { id: "healthcare", name: "Healthcare" },
  { id: "retail", name: "Retail & FMCG" },
  { id: "hospitality", name: "Hospitality" },
  { id: "logistics", name: "Logistics" },
] as const;

/** One shared practice list (nav dropdown, footer, home, /services anchors). */
export const practices = [
  { id: "software", name: "Software development", short: "Software" },
  { id: "ai", name: "AI & automation", short: "AI & automation" },
  { id: "cloud", name: "Cloud solutions", short: "Cloud" },
  { id: "security", name: "Cybersecurity", short: "Cybersecurity" },
  { id: "teams", name: "Dedicated remote teams", short: "Dedicated teams" },
] as const;

export const mainNav = [
  { label: "Services", href: "/services", menu: "services" },
  { label: "Industries", href: "/industries", menu: "industries" },
  { label: "Platforms", href: "/platforms/joya", menu: "platforms" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Company", href: "/about", menu: "company" },
] as const;

export const companyLinks = [
  ["About", "/about"], ["Leadership", "/about/leadership"], ["Partner programme", "/partners"], ["Careers", "/careers"], ["Insights", "/insights"],
] as const;

export const platforms = [
  { name: "Joya", desc: "AI receptionist and digital human for every front desk", href: "/platforms/joya", logo: "/img/logo-joya.webp" },
  { name: "Business Brain", desc: "AI business operating system for sales, finance and operations", href: "/platforms/business-brain", logo: "/img/logo-bb.webp" },
  { name: "Beto", desc: "Private AI cloud, hosted in the Gulf or on your own servers", href: "/platforms/beto", logo: "/img/logo-beto.webp" },
];

export const footerCols = [
  { title: "Services", links: practices.map((p) => [p.name, `/services#${p.id}`] as const) },
  { title: "Platforms", links: platforms.map((p) => [p.name, p.href] as const) },
  { title: "Industries", links: sectors.map((x) => [x.name, `/industries/${x.id}`] as const) },
  { title: "Company", links: [...companyLinks, ["Case studies", "/case-studies"], ["Contact", "/contact"]] as const },
  { title: "Legal", links: [["Privacy", "/legal#privacy"], ["Terms", "/legal#terms"], ["Cookies", "/legal#cookies"]] as const },
];
