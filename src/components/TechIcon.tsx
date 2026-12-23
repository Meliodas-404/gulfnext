import {
  siTypescript, siJavascript, siPython, siOpenjdk, siDotnet, siPhp, siReact, siNextdotjs, siAngular, siNodedotjs, siLaravel, siDjango,
  siFlutter, siSwift, siKotlin, siDocker, siKubernetes, siAmazonwebservices, siGooglecloud, siPostgresql, siMongodb,
  siTerraform, siPrometheus, siGrafana, siPytorch, siJira, siGithub, siGitlab, siFigma, siSlack, siOpencv,
} from "simple-icons";
import { Brain, Database, GitBranch, ShieldCheck, Warehouse, Workflow, Search, Layers, Mic, ScanText, Cpu, Radar, Fingerprint, KeyRound, Lock, Cloud, ShieldAlert, Repeat, Users, type LucideIcon } from "lucide-react";

type Brand = { path: string; hex: string };

/** Real brand marks (Simple Icons). Microsoft marks are not in the set, so they are drawn here. */
const brands: Record<string, Brand> = {
  TypeScript: siTypescript, JavaScript: siJavascript, Python: siPython, Java: siOpenjdk, "C# and .NET": siDotnet, PHP: siPhp,
  React: siReact, "Next.js": siNextdotjs, Angular: siAngular, "Node.js": siNodedotjs, Laravel: siLaravel, Django: siDjango,
  Flutter: siFlutter, "React Native": siReact, "Native iOS (Swift)": siSwift, "Native Android (Kotlin)": siKotlin,
  Docker: siDocker, Kubernetes: siKubernetes, AWS: siAmazonwebservices, "Google Cloud": siGooglecloud,
  PostgreSQL: siPostgresql, MongoDB: siMongodb,
  Swift: siSwift, Kotlin: siKotlin, ".NET": siDotnet, Terraform: siTerraform, Prometheus: siPrometheus, Grafana: siGrafana,
  PyTorch: siPytorch, Jira: siJira, GitHub: siGithub, GitLab: siGitlab, Figma: siFigma, Slack: siSlack, OCR: siOpencv,
  "Microsoft Teams": { hex: "6264A7", path: "M20.6 8.4a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2zM16 6.5a2.8 2.8 0 1 0-2.8-2.8A2.8 2.8 0 0 0 16 6.5zM22.5 9.6h-4.3v6.6a3.4 3.4 0 0 0 4.3-3.3zM2 7.4h11.7v11.7H2zM9.5 9.9H5.6v1.1h1.3v4.4h1.3V11h1.3zM14.7 7.6h4.2v9.1a4.4 4.4 0 0 1-4.7 4.4 4.4 4.4 0 0 1-3.8-2.4h3.5a.8.8 0 0 0 .8-.8z" },
  "Microsoft Azure": { hex: "0089D6", path: "M5.48 2.86h6.58L5.23 23.11a1.05 1.05 0 0 1-1 .71H.95a1.05 1.05 0 0 1-1-1.39L4.48 3.57a1.05 1.05 0 0 1 1-.71zm9.56 13.58H4.6a.48.48 0 0 0-.33.84l6.71 6.26a1.06 1.06 0 0 0 .72.28h5.92zM12.06 2.86h6.58a1.05 1.05 0 0 1 1 .71l6.35 18.86a1.05 1.05 0 0 1-1 1.39h-6.62a1.05 1.05 0 0 0 1-1.39z" },
  "Power BI": { hex: "F2C811", path: "M10 4h4v18h-4zM16 9h4v13h-4zM4 13h4v9H4z" },
};
const generic: Record<string, LucideIcon> = {
  "Vector search": Search, "Retrieval augmented generation": Layers, "Speech to text": Mic, "GPU servers": Cpu, "CI/CD": GitBranch,
  SIEM: Radar, EDR: ShieldAlert, "IAM and SSO": Fingerprint, "Vulnerability scanning": ScanText, "Cloud security posture": Cloud, Encryption: Lock, "Agile and Scrum": Repeat,
  "البحث المتجهي": Search, "التوليد المعزز بالاسترجاع": Layers, "تحويل الكلام إلى نص": Mic, "التعرف الضوئي": ScanText, "خوادم GPU": Cpu,
  "الهوية والدخول الموحد": KeyRound, "فحص الثغرات": ScanText, "وضع أمن السحابة": Cloud, "التشفير": Lock, "Agile وScrum": Users,
  "SQL Server": Database, "Data warehouses": Warehouse, "ETL pipelines": Workflow, "Machine learning": Brain, "CI/CD pipelines": GitBranch, WAF: ShieldCheck,
};

/** Brand colour, lifted to white when it would be too dark on navy. */
function colourOnNavy(hex: string) {
  const n = parseInt(hex, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.32 ? "#FFFFFF" : `#${hex}`;
}

export function TechIcon({ name, light = false }: { name: string; light?: boolean }) {
  const b = brands[name];
  if (b) return <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" aria-hidden fill={light ? `#${b.hex}` : colourOnNavy(b.hex)}><path d={b.path} /></svg>;
  const G = generic[name];
  return G ? <G aria-hidden className={`size-[18px] shrink-0 ${light ? "text-accent" : "text-[#0BB58C]"}`} strokeWidth={1.7} /> : null;
}
