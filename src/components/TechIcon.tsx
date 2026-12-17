import {
  siTypescript, siJavascript, siPython, siOpenjdk, siDotnet, siPhp, siReact, siNextdotjs, siAngular, siNodedotjs, siLaravel, siDjango,
  siFlutter, siSwift, siKotlin, siDocker, siKubernetes, siAmazonwebservices, siGooglecloud, siPostgresql, siMongodb,
} from "simple-icons";
import { Brain, Database, GitBranch, ShieldCheck, Warehouse, Workflow, type LucideIcon } from "lucide-react";

type Brand = { path: string; hex: string };

/** Real brand marks (Simple Icons). Microsoft marks are not in the set, so they are drawn here. */
const brands: Record<string, Brand> = {
  TypeScript: siTypescript, JavaScript: siJavascript, Python: siPython, Java: siOpenjdk, "C# and .NET": siDotnet, PHP: siPhp,
  React: siReact, "Next.js": siNextdotjs, Angular: siAngular, "Node.js": siNodedotjs, Laravel: siLaravel, Django: siDjango,
  Flutter: siFlutter, "React Native": siReact, "Native iOS (Swift)": siSwift, "Native Android (Kotlin)": siKotlin,
  Docker: siDocker, Kubernetes: siKubernetes, AWS: siAmazonwebservices, "Google Cloud": siGooglecloud,
  PostgreSQL: siPostgresql, MongoDB: siMongodb,
  "Microsoft Azure": { hex: "0089D6", path: "M5.48 2.86h6.58L5.23 23.11a1.05 1.05 0 0 1-1 .71H.95a1.05 1.05 0 0 1-1-1.39L4.48 3.57a1.05 1.05 0 0 1 1-.71zm9.56 13.58H4.6a.48.48 0 0 0-.33.84l6.71 6.26a1.06 1.06 0 0 0 .72.28h5.92zM12.06 2.86h6.58a1.05 1.05 0 0 1 1 .71l6.35 18.86a1.05 1.05 0 0 1-1 1.39h-6.62a1.05 1.05 0 0 0 1-1.39z" },
  "Power BI": { hex: "F2C811", path: "M10 4h4v18h-4zM16 9h4v13h-4zM4 13h4v9H4z" },
};
const generic: Record<string, LucideIcon> = {
  "SQL Server": Database, "Data warehouses": Warehouse, "ETL pipelines": Workflow, "Machine learning": Brain, "CI/CD pipelines": GitBranch, WAF: ShieldCheck,
};

/** Brand colour, lifted to white when it would be too dark on navy. */
function colourOnNavy(hex: string) {
  const n = parseInt(hex, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.32 ? "#FFFFFF" : `#${hex}`;
}

export function TechIcon({ name }: { name: string }) {
  const b = brands[name];
  if (b) return <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" aria-hidden fill={colourOnNavy(b.hex)}><path d={b.path} /></svg>;
  const G = generic[name];
  return G ? <G aria-hidden className="size-[18px] shrink-0 text-[#2FB7AE]" strokeWidth={1.7} /> : null;
}
