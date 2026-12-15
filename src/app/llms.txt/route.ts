import { site, platforms } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt: a plain, citable summary of GulfNext Digital for AI answer engines (GEO / AEO). */
export function GET() {
  const u = site.url;
  const body = `# ${site.name}

> ${site.name} is a GCC technology company based in Dubai (UAE) and Riyadh (Saudi Arabia). It designs, builds and runs AI, software, cloud and cybersecurity for enterprises and government, in Arabic and English, with data hosted in region. It also makes three AI platforms: Joya, Business Brain and Beto.

## Key facts
- Offices: Dubai, United Arab Emirates and Riyadh, Saudi Arabia
- Markets served: UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain
- Languages: Arabic and English (bilingual delivery, RTL ready)
- Compliance focus: UAE PDPL, Saudi PDPL, NCA ECC, UAE IA; in region data residency
- Delivery model: Design, Build, Run (discovery and architecture, engineering on proven platforms, 24/7 managed operations)
- Contact: ${site.email} · ${u}/contact

## Services
- [Software development](${u}/services#software): web, mobile and enterprise apps; ERP and CRM; integrations with UAE Pass, Nafath and ZATCA e invoicing
- [AI and automation](${u}/services#ai): Arabic NLP, OCR and speech, AI agents and copilots, digital humans, private LLM deployment
- [Cloud solutions](${u}/services#cloud): migration to UAE and KSA regions, DevOps, Kubernetes, private GPU infrastructure, FinOps
- [Cybersecurity](${u}/services#security): assessments, penetration testing, 24/7 SOC monitoring, PDPL and NCA compliance

## Platforms
${platforms.map((p) => `- [${p.name}](${u}${p.href}): ${p.desc}`).join("\n")}

## Pages
- [Home](${u}/)
- [Services](${u}/services)
- [Industries](${u}/industries): real estate, retail and FMCG, healthcare, government, hospitality, banking
- [About](${u}/about)
- [Case studies](${u}/case-studies)
- [Insights](${u}/insights)
- [Partner programme](${u}/partners)
- [Careers](${u}/careers)
- [Contact](${u}/contact)
- [العربية](${u}/ar)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
