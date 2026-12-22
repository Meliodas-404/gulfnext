import { HeroPhoto } from "@/components/HeroPhoto";
import { Figure } from "@/components/Figure";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button, Eyebrow } from "@/components/ui";

export const metadata = pageMeta({
  title: "Careers",
  description: "GulfNext Digital is always interested in strong engineers. Send your CV to info@gulfnextdigital.com.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd data={crumbs([["Careers", "/careers"]])} />
      <section aria-labelledby="careers-title" className="relative isolate overflow-hidden on-photo flex min-h-[520px] flex-col justify-end lg:min-h-[600px]  lg: pb-[72px] pt-[140px] lg:pt-[170px]">
        <HeroPhoto src="/img/eng-team.webp" position="50% 40%" />
        <div className="container-x flex flex-col gap-6">
          <div data-reveal><Eyebrow>Careers</Eyebrow></div>
          <h1 id="careers-title" data-reveal className="h1 max-w-[860px] text-fg">Build the Gulf&apos;s next platforms.</h1>
          <p data-reveal className="max-w-[640px] text-lg leading-7 text-muted">
            We are always interested in strong engineers. Send your CV to{" "}
            <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">{site.email}</a>.
          </p>
          <div data-reveal><Button href={`mailto:${site.email}`}>Send your CV</Button></div>
        </div>
      </section>
      <div className="container-x pb-24 pt-12 lg:pb-40"><Figure src="/img/pg-careers.webp" alt="A Saudi engineer and a colleague pair programming in a Riyadh office" /></div>
    </>
  );
}
