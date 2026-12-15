export type Team = "Engineering" | "AI and data" | "Sales" | "Security";

export type Job = { title: string; team: Team; city: "Dubai" | "Riyadh"; type: string; href: string };

const detail = "/careers/senior-ai-engineer-arabic-nlp";

export const teams: Team[] = ["Engineering", "AI and data", "Sales", "Security"];

export const jobs: Job[] = [
  { title: "Senior AI Engineer, Arabic NLP", team: "AI and data", city: "Dubai", type: "Full time", href: detail },
  { title: "Full Stack Engineer", team: "Engineering", city: "Riyadh", type: "Full time", href: detail },
  { title: "Cloud Platform Engineer", team: "Engineering", city: "Dubai", type: "Full time", href: detail },
  { title: "Enterprise Account Executive, KSA", team: "Sales", city: "Riyadh", type: "Full time", href: detail },
  { title: "SOC Analyst", team: "Security", city: "Dubai", type: "Full time", href: detail },
  { title: "Mobile Engineer, React Native", team: "Engineering", city: "Dubai", type: "Full time", href: detail },
  { title: "Backend Engineer, Payments", team: "Engineering", city: "Riyadh", type: "Full time", href: detail },
  { title: "DevSecOps Engineer", team: "Engineering", city: "Dubai", type: "Full time", href: detail },
  { title: "Frontend Engineer", team: "Engineering", city: "Riyadh", type: "Full time", href: detail },
  { title: "Machine Learning Engineer, Speech", team: "AI and data", city: "Riyadh", type: "Full time", href: detail },
  { title: "Data Engineer", team: "AI and data", city: "Dubai", type: "Full time", href: detail },
  { title: "Partner Sales Manager, UAE", team: "Sales", city: "Dubai", type: "Full time", href: detail },
];
