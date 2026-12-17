import { pageMeta } from "@/lib/seo";
import { Figure } from "@/components/Figure";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm, type Intent } from "../../(site)/contact/_components/ContactForm";
import { Offices } from "../../(site)/contact/_components/Offices";

export const metadata = pageMeta({
  title: "تواصل معنا: مكاتبنا في دبي والرياض",
  description: "ابدأ مشروعًا أو احجز عرضًا لمنصاتنا أو كن شريكًا أو انضم إلى فريقنا. جلف نكست ديجيتال في دبي والرياض، ويرد عليك أحد كبار فريقنا خلال يوم عمل واحد.",
  path: "/contact",
  locale: "ar",
  enTitle: "Contact Us: Offices in Dubai and Riyadh",
});

const days: Record<string, string[]> = {
  AE: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  SA: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
};

const arOffice: Record<string, { city: string; street: string }> = {
  AE: { city: "دبي", street: "الخليج التجاري" },
  SA: { city: "الرياض", street: "طريق الملك فهد" },
};

const officeLd = site.offices.map((o) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: `جلف نكست ديجيتال ${arOffice[o.countryCode]?.city ?? o.city}`,
  inLanguage: "ar",
  parentOrganization: { "@id": `${site.url}/#org` },
  url: `${site.url}/ar/contact`,
  email: site.email,
  telephone: "+1-646-255-3729",
  address: { "@type": "PostalAddress", streetAddress: arOffice[o.countryCode]?.street ?? o.line.split(",")[0], addressLocality: arOffice[o.countryCode]?.city ?? o.city, addressCountry: o.countryCode },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: days[o.countryCode], opens: "09:00", closes: "18:00" }],
}));

// Static page (CDN cached); ?intent= is read on the client by ContactForm.
export default function ContactPageAr() {
  const initial: Intent = "project";
  return (
    <>
      {officeLd.map((d, i) => <JsonLd key={i} data={d} />)}
      <section aria-labelledby="contact-title" className="relative overflow-hidden pt-[140px] lg:pt-[170px]">
        <div className="container-x relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="flex flex-col gap-6">
            <Eyebrow>تواصل معنا</Eyebrow>
            <h1 id="contact-title" className="h1 text-fg">كيف يمكننا مساعدتك؟</h1>
          </div>
          <p data-reveal className="max-w-[380px] text-base leading-[26px] text-muted">يرد عليك أحد كبار فريقنا خلال يوم عمل واحد.</p>
        </div>
      </section>
      <div className="container-x pt-12"><Figure src="/img/pg-contact-office.webp" alt="أبراج المكاتب في الخليج التجاري بدبي وقت الغروب" ratio="aspect-[16/6]" priority /></div>
      <section aria-label="نموذج التواصل والمكاتب" className="pb-24 pt-12 lg:pb-40">
        <ContactForm initial={initial} aside={<Offices />} />
      </section>
    </>
  );
}
