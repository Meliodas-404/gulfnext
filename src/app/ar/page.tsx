import { AISection } from "@/components/AISection";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { HeroAr } from "./_home/Hero";
import { Services, Platforms, Industries, WhyGulfNext, Faq, FinalCta, faqs } from "./_home/sections";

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
      <Services />
      <AISection t={{
        rtl: true, l1: "الذكاء", l2: "الاصطناعي",
        lead: "نحدد أين يصنع الذكاء الاصطناعي قيمة حقيقية في عملك، ثم نصممه ونبنيه ونشغّله بالعربية والإنجليزية وعلى بنية تتحكم بها.",
        tags: ["وكلاء ومساعدون أذكياء", "استراتيجية الذكاء الاصطناعي", "معالجة العربية والكلام", "البشر الرقميون", "نماذج لغوية خاصة"],
        a: ["اكتشف الذكاء الاصطناعي والأتمتة", "/ar/services/ai"], b: ["تعرّف على جويا", "/ar/platforms/joya"],
      }} />
      <Platforms />
      <Industries />
      <WhyGulfNext />
      <Faq />
      <FinalCta />
    </>
  );
}
