import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Rosette } from "@/components/brand";
import { Eyebrow } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm, type Intent } from "./_components/ContactForm";
import { Offices } from "./_components/Offices";

export const metadata = pageMeta({
  title: "Contact GulfNext Digital in Dubai and Riyadh",
  description: "Contact GulfNext Digital to start a project, become a partner, book a platform demo or join the team. A senior person replies within one working day.",
  path: "/contact",
});

const intents: Intent[] = ["project", "partner", "demo", "careers"];

const officeLd = [
  { city: "Dubai", street: "Business Bay", country: "AE", phone: site.phoneUae, days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
  { city: "Riyadh", street: "King Fahd Road", country: "SA", phone: site.phoneKsa, days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"] },
].map((o) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: `${site.name} ${o.city}`,
  url: `${site.url}/contact`,
  email: site.email,
  telephone: o.phone,
  address: { "@type": "PostalAddress", streetAddress: o.street, addressLocality: o.city, addressCountry: o.country },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: o.days, opens: "09:00", closes: "18:00" }],
}));

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ intent?: string }> }) {
  const { intent } = await searchParams;
  const initial = intents.includes(intent as Intent) ? (intent as Intent) : "project";
  return (
    <>
      {officeLd.map((d, i) => <JsonLd key={i} data={d} />)}
      <section aria-labelledby="contact-title" className="relative overflow-hidden pt-[140px] lg:pt-[170px]">
        <Rosette className="absolute -right-20 top-[60px] size-[320px] opacity-[0.09] lg:size-[480px]" />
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
