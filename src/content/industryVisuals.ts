import { profiles, type SectorId } from "@/content/industries";

/** A fitting photo for each sector solution, picked from the English title (Arabic pages reuse it by index). */
function pick(sector: SectorId, t: string): string {
  const x = t.toLowerCase();
  if (/patient/.test(x)) return "/img/sector-healthcare.webp";
  if (/guest|concierge/.test(x) && sector === "hospitality") return "/img/sector-hospitality.webp";
  if (/joya|branch|service centre|front door|concierge/.test(x))
    return sector === "banking" ? "/img/band-joya-banking-gn.webp" : sector === "government" ? "/img/band-joya-government-gn.webp" : "/img/band-joya-corporate-gn.webp";
  if (/document ai/.test(x)) return "/img/hl-ai-ocr.webp";
  if (/private ai/.test(x)) return sector === "government" ? "/img/band-beto-government.webp" : sector === "healthcare" ? "/img/band-beto-healthcare.webp" : "/img/band-beto-banking.webp";
  if (/sales assistant|guest messaging/.test(x)) return "/img/hl-ai-agents.webp";
  if (/route|tracking/.test(x)) return "/img/band-bb-trading.webp";
  if (/security/.test(x)) return "/img/hl-security-compliance.webp";
  if (/invoic/.test(x)) return "/img/pi-bb-svc-invoice.webp";
  if (/lead|crm/.test(x)) return "/img/pi-bb-retail-sales.webp";
  if (/business brain|one view|performance/.test(x)) return sector === "retail" ? "/img/band-bb-retail.webp" : "/img/hl-cloud-finops.webp";
  if (/connected operations/.test(x)) return "/img/band-bb-manufacturing.webp";
  if (/dedicated team/.test(x)) return "/img/hl-teams-engineers.webp";
  if (/modernis/.test(x)) return "/img/hl-software-modern.webp";
  if (/cloud|integration/.test(x)) return "/img/hl-software-integrate.webp";
  if (/onboarding|customer app|commerce|portal/.test(x)) return "/img/hl-software-rtl.webp";
  return `/img/solve-${sector}.webp`;
}

export const solutionImages = (sector: SectorId) => profiles[sector].solutions.map((s) => pick(sector, s.t));
