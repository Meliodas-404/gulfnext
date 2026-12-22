import { HomeHero } from "@/components/HomeHero";

export function HeroAr() {
  return (
    <HomeHero t={{
      rtl: true,
      tag: "الذكاء الاصطناعي · البرمجيات · السحابة · الأمن · الفرق",
      h1: "الذكاء الاصطناعي والبرمجيات والسحابة والأمن لمؤسسات الخليج.",
      lead: "العربية أولًا، وبياناتك تبقى في الخليج. نصمم ونبني ونشغّل من دبي والرياض.",
      cta: "تحدث إلينا", ctaHref: "/ar/contact", more: "خدماتنا", moreHref: "/ar/services",
      facts: [["5", "ممارسات، وشريك واحد"], ["3", "منصات ذكاء اصطناعي خاصة بنا"]],
    }} />
  );
}
