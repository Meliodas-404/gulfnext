import { GulfHorizon } from "@/components/GulfHorizon";
import { AISection } from "@/components/AISection";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "./_home/Hero";
import { Services, Platforms, Industries, WhyGulfNext, Faq, FinalCta, faqs } from "./_home/sections";

export const metadata = pageMeta({
  title: "AI, Software, Cloud and Security for GCC",
  description: "GulfNext Digital designs, builds and runs AI, software, cloud and security for GCC enterprises, Arabic first, with your data hosted in the UAE or KSA.",
  path: "/",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/** Home, in the order set by the Dec 17 brief (section 4). */
export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <Hero />
      <Services />
      <AISection t={{
        title: "AI that speaks Arabic and runs where your data lives.",
        lead: "We find where AI creates real value, then design, build and run it, in Arabic and English and on infrastructure you control.",
        caps: [
          { t: "AI agents and copilots", d: "Assistants that read your documents and systems, draft work and suggest next steps.", img: "/img/ai-obj-agents-gn.webp" },
          { t: "Arabic NLP and speech", d: "Gulf Arabic text, documents and voice, understood alongside English.", img: "/img/ai-obj-arabic-gn.webp" },
          { t: "Digital humans", d: "Joya greets and helps visitors at kiosks and screens, in Arabic and English.", img: "/img/ai-obj-human-gn.webp" },
          { t: "Private LLMs", d: "Models in region or on your own servers with Beto, so data never leaves.", img: "/img/ai-obj-private-gn.webp" },
          { t: "Workflow automation", d: "Routine steps move between systems on their own, with clear logs of what ran.", img: "/img/ai-obj-automation-gn.webp" },
        ],
        a: ["Explore AI and automation", "/services/ai"], b: ["Meet Joya", "/platforms/joya"],
      }} />
      <Platforms />
      <Industries />
      <GulfHorizon t={{
        title: "Beyond the horizon.",
        lead: "From Dubai and Riyadh we design, build and run technology for organisations across the GCC, in Arabic and English.",
        cta: ["Talk to us", "/contact"],
        names: { SAU: "Saudi Arabia", ARE: "UAE", OMN: "Oman", QAT: "Qatar", BHR: "Bahrain", KWT: "Kuwait" },
        cities: { riyadh: "Riyadh", dubai: "Dubai" },
      }} />
      <WhyGulfNext />
      <Faq />
      <FinalCta />
    </>
  );
}
