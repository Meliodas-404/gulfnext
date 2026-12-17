import { site, platforms, sectors, socials } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt: a plain, citable summary of GulfNext Digital for AI answer engines (GEO / AEO). */
export function GET() {
  const u = site.url;
  const body = `# ${site.name}

> ${site.name} is a GCC technology company based in Dubai (UAE) and Riyadh (Saudi Arabia). It designs, builds and runs AI, software, cloud and cybersecurity for enterprises and government, in Arabic and English, with data hosted in region. It also makes three AI platforms: Joya, Business Brain and Beto.

## Key facts
- Offices: Dubai, United Arab Emirates and Riyadh, Saudi Arabia
- Markets served: United Arab Emirates and Saudi Arabia, and the wider GCC
- Languages: Arabic and English (Arabic first, bilingual delivery, RTL ready)
- Compliance focus: UAE PDPL, Saudi PDPL, NCA ECC, UAE IA; in region data residency
- Delivery model: Design, Build, Run (discovery and architecture, engineering on proven platforms, 24/7 managed operations)
- Legal entity: ${site.legalName}
- Contact: ${site.email} · ${site.phoneLabel} ${site.phone} · ${u}/contact
- Social: ${socials.map((s) => s.href).join(" · ")}

## Services
- [Software development](${u}/services#software): web, mobile and enterprise apps; ERP and CRM; integrations with UAE Pass, Nafath and ZATCA e invoicing
- [AI and automation](${u}/services#ai): Arabic NLP, OCR and speech, AI agents and copilots, digital humans, private LLM deployment
- [Cloud solutions](${u}/services#cloud): migration to UAE and KSA regions, DevOps, Kubernetes, private GPU infrastructure, FinOps
- [Cybersecurity](${u}/services#security): assessments, penetration testing, monitoring, PDPL and NCA compliance
- [Dedicated remote teams](${u}/services#teams): engineers, project managers, UI/UX, data and BI specialists

## Platforms
${platforms.map((p) => `- [${p.name}](${u}${p.href}): ${p.desc}`).join("\n")}

## Pages
- [Home](${u}/)
- [Services](${u}/services)
- [Industries](${u}/industries): ${sectors.map((x) => x.name).join(", ")}
- [About](${u}/about)
- [Leadership](${u}/about/leadership)
- [Case studies](${u}/case-studies)
- [Insights](${u}/insights)
- [Partner programme](${u}/partners)
- [Careers](${u}/careers)
- [Contact](${u}/contact)

## Arabic
Every page is also available in Arabic at /ar + the same path, for example [الرئيسية](${u}/ar), [الخدمات](${u}/ar/services), [تواصل معنا](${u}/ar/contact).
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
