import { HeroPhoto } from "@/components/HeroPhoto";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm, type Intent } from "./_components/ContactForm";
import { Offices } from "./_components/Offices";

export const metadata = pageMeta({
  title: "Contact Us: Offices in Dubai and Riyadh",
  description: "Start a project, book a platform demo, partner with us or join the team. GulfNext Digital, Dubai and Riyadh. A senior person replies within one working day.",
  path: "/contact",
});

const days: Record<string, string[]> = {
  AE: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  SA: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
};

const officeLd = site.offices.map((o) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: `${site.name} ${o.city}`,
  parentOrganization: { "@id": `${site.url}/#org` },
  url: `${site.url}/contact`,
  email: site.email,
  telephone: "+1-646-255-3729",
  address: { "@type": "PostalAddress", streetAddress: o.line.split(",")[0], addressLocality: o.city, addressCountry: o.countryCode },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: days[o.countryCode], opens: "09:00", closes: "18:00" }],
}));

// Static page (CDN cached); ?intent= is read on the client by ContactForm.
export default function ContactPage() {
  const initial: Intent = "project";
  return (
    <>
      {officeLd.map((d, i) => <JsonLd key={i} data={d} />)}
      <section aria-labelledby="contact-title" className="relative isolate overflow-hidden on-photo flex min-h-[520px] flex-col justify-end lg:min-h-[600px]  lg:pb-20 pt-[140px] lg:pt-[170px]">
        <HeroPhoto src="/img/pg-contact-office.webp" position="50% 50%" />
        <div className="container-x relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="flex flex-col gap-6">
            <Eyebrow>Contact</Eyebrow>
            <h1 id="contact-title" className="h1 text-fg">How can we help?</h1>
          </div>
          <p data-reveal className="max-w-[380px] text-base leading-[26px] text-muted">A senior person replies within one working day.</p>
        </div>
      </section>
      <section aria-label="Contact form and offices" className="pb-24 pt-12 lg:pb-40">
        <ContactForm initial={initial} aside={<Offices />} />
      </section>
    </>
  );
}
