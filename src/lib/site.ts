export const site = {
  name: "GulfNext Digital",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://gulfnext.vercel.app").replace(/\/$/, ""),
  description: "AI, software, cloud and cybersecurity for GCC enterprises. Built in Dubai and Riyadh.",
  email: "hello@gulfnextdigital.com",
  phoneUae: "+971 4 000 0000",
  phoneKsa: "+966 11 000 0000",
  whatsapp: "https://wa.me/97140000000",
};

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Platforms", href: "/platforms", mega: true },
  { label: "Company", href: "/about" },
] as const;

export const platforms = [
  { name: "Joya", desc: "AI receptionist and digital human for every front desk", href: "/platforms/joya", logo: "/img/logo-joya.webp" },
  { name: "Business Brain", desc: "One AI brain for sales, finance and operations", href: "/platforms/business-brain", logo: "/img/logo-bb.webp" },
  { name: "Beto", desc: "Private AI cloud on QSor GPUs or your own servers", href: "/platforms/beto", logo: "/img/logo-beto.webp" },
];

export const footerCols = [
  { title: "Services", links: [["Software development", "/services#software"], ["AI & automation", "/services#ai"], ["Cloud solutions", "/services#cloud"], ["Cybersecurity", "/services#security"]] },
  { title: "Platforms", links: [["Joya", "/platforms/joya"], ["Business Brain", "/platforms/business-brain"], ["Beto", "/platforms/beto"]] },
  { title: "Industries", links: [["Real estate", "/industries"], ["Retail & FMCG", "/industries"], ["Healthcare", "/industries"], ["Government", "/industries"], ["Banking", "/industries"]] },
  { title: "Company", links: [["About", "/about"], ["Case studies", "/case-studies"], ["Insights", "/insights"], ["Careers", "/careers"], ["Partners", "/partners"], ["Contact", "/contact"]] },
] as const;
