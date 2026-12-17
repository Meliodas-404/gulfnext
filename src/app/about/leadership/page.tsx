import { crumbs, pageMeta } from "@/lib/seo";
import { Figure } from "@/components/Figure";
import { site, socials } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui";
import { LeaderCard } from "@/components/LeaderCard";
import { leaders } from "@/content/leaders";

export const metadata = pageMeta({
  title: "Leadership: The People Behind GulfNext",
  description: "Meet the leadership team of GulfNext Digital, the GCC technology company that designs, builds and runs Arabic first AI, software, cloud and security.",
  path: "/about/leadership",
});

const values = [
  { t: "Arabic first", d: "Every product works in Arabic before it ships." },
  { t: "Data stays in the Gulf", d: "UAE or KSA hosting by default." },
  { t: "We run what we build", d: "We stay accountable after launch." },
  { t: "Measured results", d: "Clear numbers, reported plainly." },
];

// Person JSON-LD only for leaders whose name has been supplied.
const personLd = leaders.filter((l) => l.name).map((l) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: l.name,
  ...(l.title ? { jobTitle: l.title } : {}),
  ...(l.photo ? { image: `${site.url}${l.photo}` } : {}),
  ...(l.location ? { workLocation: { "@type": "Place", name: l.location } } : {}),
  ...(l.linkedin ? { sameAs: [l.linkedin] } : {}),
  worksFor: { "@type": "Organization", name: site.name, url: site.url, sameAs: socials.map((s) => s.href) },
}));

export default function LeadershipPage() {
  return (
    <>
      <JsonLd data={crumbs([["About", "/about"], ["Leadership", "/about/leadership"]])} />
      {personLd.map((p, i) => <JsonLd key={i} data={p} />)}

      <section aria-labelledby="leadership-title" className="bg-navy-900 pt-[150px] pb-20 text-white lg:pt-[190px] lg:pb-28">
        <div className="container-x flex flex-col gap-6">
          <span data-reveal className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">Our Leadership</span>
          <h1 id="leadership-title" data-reveal className="h1 max-w-[900px] text-white">The people behind GulfNext</h1>
          <p data-reveal className="max-w-[620px] text-lg leading-[30px] text-white/80">A small leadership team accountable for every system we design, build and run for our clients.</p>
        </div>
      </section>

      <section aria-label="Leadership team" className="container-x section-y">
        <ul className="grid gap-6 lg:grid-cols-2">
          {leaders.map((l) => <li key={l.id} data-reveal><LeaderCard l={l} /></li>)}
        </ul>
      </section>

      <section aria-labelledby="principles-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-10">
          <h2 id="principles-title" className="h2 text-fg">How we lead.</h2>
          <Figure src="/img/pg-leadership.webp" alt="An executive boardroom overlooking the Riyadh skyline at dusk" ratio="aspect-[16/6]" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.t} data-reveal className="flex flex-col gap-2 border-t border-line-strong pt-5">
                <h3 className="font-display text-xl font-semibold text-fg">{v.t}</h3>
                <p className="text-[15px] leading-6 text-muted">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="build-title" className="bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="build-title" className="h2 max-w-[640px] text-white">Want to build with us?</h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/careers">See careers</Button>
            <Button href="/contact" variant="ghost" icon="none">Talk to us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
