import { HomeHero } from "@/components/HomeHero";

export function Hero() {
  return (
    <HomeHero t={{
      tag: "AI · Software · Cloud · Security · Teams",
      h1: "AI, software, cloud and security for GCC enterprises.",
      lead: "Arabic first, with your data kept in the Gulf. We design it, build it and run it from Dubai and Riyadh.",
      cta: "Talk to us", ctaHref: "/contact", more: "Our services", moreHref: "/services",
      facts: [["5", "practices, one partner"], ["3", "AI platforms of our own"]],
    }} />
  );
}
