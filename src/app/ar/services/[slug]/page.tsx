import { notFound } from "next/navigation";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { ServiceDetail } from "@/components/ServiceDetail";
import { serviceIds, services, type ServiceId } from "@/content/services";

type Params = { params: Promise<{ slug: string }> };
const LOC: "en" | "ar" = "ar";

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceIds.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  if (!serviceIds.includes(slug as ServiceId)) return {};
  const s = services[LOC][slug as ServiceId];
  return pageMeta({ title: s.metaTitle, description: s.metaDesc, path: `/services/${slug}`, locale: LOC, enTitle: services.en[slug as ServiceId].metaTitle, eyebrow: `Services · ${services.en[slug as ServiceId].name}` });
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  if (!serviceIds.includes(slug as ServiceId)) notFound();
  const id = slug as ServiceId;
  const s = services[LOC][id];
  const base = LOC === "ar" ? "/ar" : "";
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const serviceLd = { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.lead, provider: { "@id": `${site.url}/#org` }, areaServed: ["AE", "SA"], url: `${site.url}${base}/services/${id}` };
  return (
    <>
      <JsonLd data={crumbs([[LOC === "ar" ? "الخدمات" : "Services", `${base}/services`], [s.name, `${base}/services/${id}`]])} />
      <JsonLd data={faqLd} />
      <JsonLd data={serviceLd} />
      <ServiceDetail id={id} s={s} locale={LOC} />
    </>
  );
}
