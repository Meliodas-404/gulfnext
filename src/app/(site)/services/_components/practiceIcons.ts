import { BrainCircuit, Cloud, CodeXml, ShieldCheck, Users, type LucideIcon } from "lucide-react";

/** One line icon per practice, used on the Services page and its practice dock (EN and AR). */
export const practiceIcons: Record<string, LucideIcon> = {
  software: CodeXml,
  ai: BrainCircuit,
  cloud: Cloud,
  security: ShieldCheck,
  teams: Users,
};
