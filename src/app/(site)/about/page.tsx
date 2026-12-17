import Image from "next/image";
import { Figure } from "@/components/Figure";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { Socials } from "@/components/Socials";
import { Portrait } from "@/components/LeaderCard";
import { leaders, leaderHeading, leaderSub } from "@/content/leaders";

export const metadata = pageMeta({
  title: "About GulfNext Digital, Dubai and Riyadh",
  description: "GulfNext Digital LLC FZ is a GCC technology company that designs, builds and runs Arabic first AI, software, cloud and security, with data kept in the Gulf.",
  path: "/about",
});

const values = [
  { t: "Arabic first", d: "Every screen, document and model works in Arabic before it ships, not as an afterthought." },
  { t: "Data stays in the Gulf", d: "We host in UAE or KSA regions or on your servers by default, aligned with local PDPL rules." },
  { t: "We run what we build", d: "We operate our own platforms, so we design for the years after launch, not just the launch." },
  { t: "Measured results", d: "We agree the numbers that matter at the start and report against them, plainly." },
  { t: "Your IP stays yours", d: "NDAs and clear IP ownership are standard. What we build for you belongs to you." },
];

const agendas = [
  { t: "UAE National AI Strategy 2031", d: "Arabic first AI for public and private services." },
  { t: "Saudi Vision 2030", d: "Digital transformation with data kept inside the Kingdom." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={crumbs([["About", "/about"]])} />

      {/* Hero */}
      <section aria-labelledby="about-title" className="relative flex min-h-[640px] items-end overflow-hidden bg-navy-900 pt-40 pb-20 lg:min-h-[760px] lg:pb-24">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div data-parallax="0.15" className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/img/about-hero.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-70" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-900)_40%,transparent)_0%,color-mix(in_oklab,var(--navy-900)_80%,transparent)_55%,var(--navy-900)_100%)]" />
        </div>
        <div className="container-x relative flex flex-col gap-8">
          <span data-reveal className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">About GulfNext Digital</span>
          <h1 id="about-title" data-reveal className="h1 max-w-[1100px] text-white">From the Gulf.<br />For the Gulf.</h1>
          <p data-reveal className="max-w-[620px] border-t border-white/15 pt-8 text-lg leading-[30px] text-white/85">
            A GCC technology company. We design, build and run AI, software, cloud and security for enterprises and government, in Arabic and English.
          </p>
        </div>
      </section>

      {/* Story, vision, mission */}
      <section aria-labelledby="story-title" className="container-x section-y grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div data-reveal className="flex flex-col gap-5">
          <Eyebrow>OUR STORY</Eyebrow>
          <h2 id="story-title" className="h2 text-fg">Built to make technology work in the region.</h2>
          <p className="text-[17px] leading-7 text-body">
            GulfNext Digital started with a simple observation: most technology arrives in the Gulf built for somewhere else. Interfaces break in Arabic, data leaves the region, and the vendor is gone after launch.
          </p>
          <p className="text-[17px] leading-7 text-body">
            We set out to do it differently: one partner that designs, builds and runs your systems, Arabic first, with your data kept in the Gulf.
          </p>
          <Figure src="/img/pg-about-story.webp" alt="A GulfNext Digital team at work in a Dubai studio with mashrabiya panels and the Burj Khalifa beyond" ratio="aspect-[16/9]" sizes="(min-width:1024px) 620px, 100vw" />
          <dl className="mt-2 grid gap-4 border-t border-line pt-6 text-[15px] sm:grid-cols-2">
            <div><dt className="text-muted">Legal entity</dt><dd className="font-semibold text-fg">{site.legalName}</dd></div>
            <div><dt className="text-muted">Head office</dt><dd className="font-semibold text-fg">{site.offices[0].line}</dd></div>
          </dl>
        </div>
        <div className="flex flex-col gap-4">
          <div data-reveal className="rounded-sm bg-navy-900 p-8 text-white">
            <span className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">Vision</span>
            <p className="mt-3 font-display text-2xl leading-8 font-semibold">A Gulf where the best technology is built here, in Arabic, for the people who use it.</p>
          </div>
          <div data-reveal className="rounded-sm border border-line bg-surface p-8">
            <span className="font-mono text-xs tracking-[0.16em] text-accent uppercase">Mission</span>
            <p className="mt-3 font-display text-2xl leading-8 font-semibold text-fg">Design, build and run reliable AI, software, cloud and security for GCC organisations, and stay accountable for how it performs.</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-10">
          <SectionHead eyebrow="OUR VALUES" title={<span id="values-title">What we hold ourselves to.</span>} />
          <Figure src="/img/pg-about-values.webp" alt="Colleagues in a kandura and an abaya placing notes on a whiteboard in a Gulf office" ratio="aspect-[16/6]" />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.t} data-reveal className="flex flex-col gap-3 rounded-sm border border-line bg-surface p-6">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="font-display text-xl font-semibold text-fg">{v.t}</h3>
                <p className="text-[15px] leading-6 text-muted">{v.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why GulfNext (old /why-us redirects here) */}
      <section id="why-gulfnext" aria-labelledby="why-title" className="scroll-mt-28 bg-navy-900 text-white">
        <div className="container-x section-y grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <span className="font-mono text-xs tracking-[0.16em] text-[#2FB7AE] uppercase">Why GulfNext</span>
            <h2 id="why-title" className="h2 text-white">Why teams choose us.</h2>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {[
              ["One partner", "Design, build and run under one contract and one team."],
              ["Arabic first", "Bilingual teams and AI tuned for Gulf Arabic."],
              ["Data in the Gulf", "UAE or KSA hosting, or on premise."],
              ["NDA and IP protection", "Standard on every engagement."],
              ["Fast onboarding", "A named team that starts quickly and learns your business."],
              ["Flexible engagement", "Fixed cost, time and material, dedicated teams or support."],
            ].map(([t, d]) => (
              <li key={t} data-reveal className="flex flex-col gap-1.5 border-t border-white/15 pt-5">
                <h3 className="font-display text-lg font-semibold text-white">{t}</h3>
                <p className="text-[15px] leading-6 text-white/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* National agendas */}
      <section aria-labelledby="agendas-title" className="container-x section-y flex flex-col gap-10">
        <SectionHead eyebrow="ALIGNED WITH NATIONAL AGENDAS" title={<span id="agendas-title">Building toward the region&apos;s goals.</span>} />
        <ul className="grid gap-4 md:grid-cols-2">
          {agendas.map((a) => (
            <li key={a.t} data-reveal className="flex flex-col gap-2 border-t border-line pt-6">
              <h3 className="font-display text-xl font-semibold text-fg">{a.t}</h3>
              <p className="text-[15px] leading-6 text-muted">{a.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Leadership teaser */}
      <section aria-labelledby="leaders-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-12">
          <SectionHead eyebrow="LEADERSHIP" title={<span id="leaders-title">The people behind GulfNext.</span>} aside={<TextLink href="/about/leadership">Meet our leadership</TextLink>} />
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1fr_1fr_1fr_1.3fr]">
            {leaders.map((l) => (
              <li key={l.id} data-reveal>
                <Link href="/about/leadership" className="group flex flex-col gap-3">
                  <Portrait l={l} sizes="(min-width:1024px) 18vw, 50vw" />
                  <span className="font-display text-lg font-semibold text-fg group-hover:text-accent">{leaderHeading(l)}</span>
                  {(leaderSub(l) || l.location) && <span className="-mt-2 text-sm text-muted">{leaderSub(l) ?? l.location}</span>}
                </Link>
              </li>
            ))}
            <li data-reveal className="col-span-2 lg:col-span-1">
              <Link href="/careers" className="group flex h-full min-h-[300px] flex-col justify-between rounded-sm bg-navy-900 p-7 text-white transition-colors hover:bg-navy-700">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#2FB7AE] uppercase">Careers</span>
                <span className="flex flex-col gap-4">
                  <span className="font-display text-[26px] leading-[34px] font-semibold">Build the Gulf&apos;s next platforms with us.</span>
                  <span className="inline-flex items-center gap-2 text-[15px] font-semibold">See open roles <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Follow us */}
      <section aria-labelledby="follow-title" className="container-x flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <h2 id="follow-title" className="font-display text-2xl font-semibold text-fg">Follow GulfNext Digital</h2>
          <p className="text-[15px] text-muted">News, case studies and insights from the team.</p>
        </div>
        <Socials />
      </section>
    </>
  );
}
