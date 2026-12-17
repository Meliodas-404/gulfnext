import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { HeroAr } from "./_home/Hero";
import { DeliveryStoryAr } from "./_home/DeliveryStory";
import { Stats, Services, Platforms, CaseStudies, Industries, WhyGulfNext, LeadershipTeaser, Faq, FinalCta, faqs } from "./_home/sections";

export const metadata = pageMeta({
  title: "الذكاء الاصطناعي والبرمجيات والسحابة والأمن للخليج",
  description: "جلف نكست ديجيتال تصمم وتبني وتشغّل حلول الذكاء الاصطناعي والبرمجيات والسحابة والأمن لمؤسسات الخليج، بالعربية أولًا ومع استضافة بياناتك في الإمارات أو السعودية.",
  path: "/",
  locale: "ar",
  enTitle: "AI, Software, Cloud and Security for GCC",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "ar",
  url: `${site.url}/ar`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function HomeAr() {
  return (
    <>
      <JsonLd data={faqLd} />
      <HeroAr />
      <Stats />
      <Services />
      <DeliveryStoryAr />
      <Platforms />
      <CaseStudies />
      <Industries />
      <WhyGulfNext />
      <LeadershipTeaser />
      <Faq />
      <FinalCta />
    </>
  );
}
