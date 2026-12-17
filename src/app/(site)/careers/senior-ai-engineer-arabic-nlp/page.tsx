import Link from "next/link";
import { crumbs, pageMeta } from "@/lib/seo";
import { site, socials } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { ApplyButton, ApplyCard } from "./_components/ApplyCard";

export const metadata = pageMeta({
  title: "Senior AI Engineer, Arabic NLP, Dubai",
  description: "Join GulfNext Digital in Dubai as a Senior AI Engineer for Arabic NLP. Build the models behind Joya and Beto and help AI understand Gulf Arabic dialects.",
  path: "/careers/senior-ai-engineer-arabic-nlp",
});

const sections = [
  { n: "01", title: "What you’ll do", items: ["Fine tune speech and language models on Gulf dialects", "Ship private AI to banks and government clients", "Measure accuracy and latency in production"] },
  { n: "02", title: "What you bring", items: ["5 or more years in NLP or speech", "Arabic language skills, Gulf dialect a plus", "Python, PyTorch and model serving experience"] },
];
const steps = ["Intro call", "Technical task", "Team panel", "Offer"];

const jobLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Senior AI Engineer, Arabic NLP",
  description: "<p>Build the models behind Joya and Beto. Make AI understand Gulf Arabic as well as people do.</p><ul><li>Fine tune speech and language models on Gulf dialects</li><li>Ship private AI to banks and government clients</li><li>Measure accuracy and latency in production</li></ul>",
  datePosted: "2026-12-17",
  employmentType: "FULL_TIME",
  hiringOrganization: { "@type": "Organization", name: site.name, url: site.url, sameAs: socials.map((s) => s.href), logo: `${site.url}/icon.svg` },
  jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" } },
};

export default function JobPage() {
  return (
    <section aria-labelledby="job-title" className="pb-24 pt-[140px] lg:pb-40 lg:pt-[170px]">
      <JsonLd data={jobLd} />
      <JsonLd data={crumbs([["Careers", "/careers"], ["Senior AI Engineer, Arabic NLP", "/careers/senior-ai-engineer-arabic-nlp"]])} />
      <div className="container-x flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-1 flex-col gap-10">
          <div className="flex flex-col gap-5">
            <nav aria-label="Breadcrumb" data-reveal>
              <ol className="flex items-center gap-2.5">
                <li><Link href="/careers" className="text-sm text-muted transition-colors hover:text-accent">Careers</Link></li>
                <li aria-hidden className="text-subtle">/</li>
                <li aria-current="page" className="font-mono text-[11px] tracking-[0.14em] text-accent">AI AND DATA</li>
              </ol>
            </nav>
            <h1 id="job-title" data-reveal className="h2 text-fg">Senior AI Engineer, Arabic NLP</h1>
            <p data-reveal className="text-[19px] leading-[31px] text-body">Build the models behind Joya and Beto. Make AI understand Gulf Arabic as well as people do.</p>
            <div data-reveal><ApplyButton /></div>
          </div>
          {sections.map((s) => (
            <div key={s.n} data-reveal className="flex flex-col gap-4 border-t border-line pt-8">
              <h2 className="font-display text-2xl font-medium leading-[30px] text-fg"><span className="mr-1 font-mono text-sm font-normal text-accent">{s.n}</span> {s.title}</h2>
              <ul className="flex flex-col gap-4">
                {s.items.map((it) => (
                  <li key={it} className="text-[17px] leading-7 text-body"><span aria-hidden className="text-accent">› </span>{it}</li>
                ))}
              </ul>
            </div>
          ))}
          <div data-reveal className="flex flex-col gap-4 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-medium leading-[30px] text-fg"><span className="mr-1 font-mono text-sm font-normal text-accent">03</span> Hiring process</h2>
            <ol className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s} className={i === 3 ? "rounded-sm bg-primary p-3.5 text-sm font-semibold leading-[18px] text-on-primary" : "rounded-sm border border-line-strong p-3.5 text-sm leading-[18px] text-fg transition-colors hover:border-primary"}>
                  {i + 1} · {s}
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[17px] leading-7 text-body">Ready to apply? Email your CV and a short note.</p>
            <ApplyButton />
          </div>
        </div>
        <ApplyCard />
      </div>
    </section>
  );
}
