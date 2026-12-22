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
        l1: "Artificial", l2: "Intelligence",
        lead: "We find where AI creates real value in your business, then design, build and run it, in Arabic and English and on infrastructure you control.",
        tags: ["AI AGENTS AND COPILOTS", "AI STRATEGY", "ARABIC NLP AND SPEECH", "DIGITAL HUMANS", "PRIVATE LLMS"],
        a: ["Explore AI and automation", "/services/ai"], b: ["Meet Joya", "/platforms/joya"],
      }} />
      <Platforms />
      <Industries />
      <WhyGulfNext />
      <Faq />
      <FinalCta />
    </>
  );
}
