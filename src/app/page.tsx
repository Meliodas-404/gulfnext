import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "./_home/Hero";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { LazyScrollChevron } from "@/components/three/LazyScrollChevron";
import {
  Stats, LogoMarquee, Manifesto, Services, AiStack, Industries, Engagement, CaseStudies, Platforms,
  PartnerWithUs, Comparison, HowWeDeploy, TestimonialSecurity, PartnersOffices, Faq, FinalCta, faqs,
} from "./_home/sections";

export const metadata = pageMeta({
  title: "AI, Software, Cloud and Cybersecurity in the GCC",
  description: "GulfNext Digital designs, builds and runs AI, software, cloud and cybersecurity for GCC enterprises, in Arabic and English, from Dubai and Riyadh.",
  path: "/",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <LazyScrollChevron />
      <Hero />
      <Stats />
      <LogoMarquee />
      <Manifesto />
      <VelocityMarquee items={["Engineering what's next", "AI", "Software", "Cloud", "Security"]} />
      <Services />
      <AiStack />
      <Industries />
      <Engagement />
      <CaseStudies />
      <Platforms />
      <PartnerWithUs />
      <Comparison />
      <HowWeDeploy />
      <TestimonialSecurity />
      <PartnersOffices />
      <Faq />
      <FinalCta />
    </>
  );
}
