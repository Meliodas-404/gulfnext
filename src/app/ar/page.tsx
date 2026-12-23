import { GulfHorizon } from "@/components/GulfHorizon";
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
        rtl: true,
        title: "ذكاء اصطناعي يتحدث العربية ويعمل حيث تقيم بياناتك.",
        lead: "نحدد أين يصنع الذكاء الاصطناعي قيمة حقيقية، ثم نصممه ونبنيه ونشغّله بالعربية والإنجليزية وعلى بنية تتحكم بها.",
        caps: [
          { t: "وكلاء ومساعدون أذكياء", d: "مساعدون يقرؤون مستنداتك وأنظمتك ويجهزون العمل ويقترحون الخطوات التالية.", img: "/img/ai-obj-agents-gn.webp" },
          { t: "معالجة العربية والكلام", d: "فهم النصوص والمستندات والصوت باللهجة الخليجية إلى جانب الإنجليزية.", img: "/img/ai-obj-arabic-gn.webp" },
          { t: "البشر الرقميون", d: "جويا ترحب بالزوار وتساعدهم عبر الأكشاك والشاشات بالعربية والإنجليزية.", img: "/img/ai-obj-human-gn.webp" },
          { t: "نماذج لغوية خاصة", d: "نماذج داخل المنطقة أو على خوادمك مع بيتو، فلا تغادر البيانات.", img: "/img/ai-obj-private-gn.webp" },
          { t: "أتمتة سير العمل", d: "خطوات روتينية تنتقل بين الأنظمة تلقائياً مع سجلات واضحة.", img: "/img/ai-obj-automation-gn.webp" },
        ],
        a: ["اكتشف الذكاء الاصطناعي والأتمتة", "/ar/services/ai"], b: ["تعرّف على جويا", "/ar/platforms/joya"],
      }} />
      <Platforms />
      <Industries />
      <GulfHorizon t={{
        title: "ما بعد الأفق.",
        lead: "من دبي والرياض نصمم التقنية ونبنيها ونشغّلها للمؤسسات في أنحاء الخليج، بالعربية والإنجليزية.",
        cta: ["تحدث إلينا", "/ar/contact"],
        names: { SAU: "السعودية", ARE: "الإمارات", OMN: "عُمان", QAT: "قطر", BHR: "البحرين", KWT: "الكويت" },
        cities: { riyadh: "الرياض", dubai: "دبي" },
      }} />
      <WhyGulfNext />
      <Faq />
      <FinalCta />
    </>
  );
}
