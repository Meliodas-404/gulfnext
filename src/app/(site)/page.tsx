import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "./_home/Hero";
import { Stats, Services, Platforms, Industries, WhyGulfNext, Faq, FinalCta, faqs } from "./_home/sections";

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
      <Stats />
      <Services />
      <Platforms />
      <Industries />
      <WhyGulfNext />
      <Faq />
      <FinalCta />
    </>
  );
}
