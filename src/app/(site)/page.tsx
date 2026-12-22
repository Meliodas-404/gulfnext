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
        tag: "GULFNEXT AI",
        title: "AI that speaks Arabic and runs where your data lives.",
        lead: "We find where AI creates real value, then design, build and run it, in Arabic and English and on infrastructure you control.",
        you: "YOU", ai: "AI",
        caps: [
          { t: "AI agents and copilots", d: "Assistants that read your documents and systems, draft work and suggest next steps.", q: "Summarise this week's open purchase orders.", a: "12 open orders, 3 overdue. The largest is the steel order for Jeddah, due Thursday." },
          { t: "Arabic NLP and speech", d: "Understanding Gulf Arabic text, documents and voice, alongside English.", q: "ما هي ساعات عمل الفرع يوم الجمعة؟", a: "يعمل الفرع يوم الجمعة من الساعة 4 عصراً حتى 9 مساءً." },
          { t: "Digital humans", d: "Joya greets and helps visitors at kiosks and screens, in Arabic and English.", q: "Where is the admissions office?", a: "Building B, ground floor. I have sent the map to your phone." },
          { t: "Private LLMs", d: "Models running in region or on your own servers with Beto, so data never leaves.", q: "What does our policy say about remote work?", a: "Up to two days a week with manager approval. Source: HR Policy, section 4.2." },
          { t: "Workflow automation", d: "Routine steps move between systems on their own, with clear logs of what ran.", q: "Process today's supplier invoices.", a: "18 invoices matched to orders and posted. 2 need your review." },
        ],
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
