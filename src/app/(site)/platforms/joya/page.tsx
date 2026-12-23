import { FeatureCycler } from "@/components/FeatureCycler";
import { JoyaLive } from "@/components/JoyaLive";
import { FlowSteps } from "@/components/FlowSteps";
import { IndustryBands } from "@/components/IndustryBands";
import { IndustryFeatures } from "@/components/IndustryFeatures";
import { piCopy, joyaIndustries } from "@/content/productIndustries";
import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { joyaCopy, joyaScenarios, joyaUniforms, playerLabels, joyaDevices } from "@/content/scenarios";
import Image from "next/image";
import { Languages, Globe, Mic, Eye, ListOrdered, ShoppingBag, BookOpen, RefreshCw, Settings, type LucideIcon } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui";
import { JoyaHero } from "./_components/JoyaHero";
import { ConversationChat, Faq, DemoForm } from "./_components/JoyaInteractive";
import Link from "next/link";

const path = "/platforms/joya";
export const metadata = pageMeta({
  title: "Joya, Arabic AI Receptionist for the GCC",
  description: "Joya is a bilingual Arabic and English AI receptionist that greets visitors, answers from your own knowledge and manages your queue, across the GCC.",
  path,
});


const features: { icon: LucideIcon; title: string; desc: string; hl?: boolean }[] = [
  { icon: Languages, title: "Bilingual communication", desc: "Fluent in Arabic and English. She replies in whichever language each visitor uses." },
  { icon: Globe, title: "Optional live web lookup", desc: "If you switch it on, she can look up current public information when a question goes beyond your content." },
  { icon: Mic, title: "AI voice technology", desc: "Natural, friendly speech, with a live face that moves as she talks." },
  { icon: Eye, title: "Visitor detection", desc: "An optional camera notices people approaching, so she greets them before they say a word." },
  { icon: ListOrdered, title: "AI queue manager", desc: "Issues tokens for the right counter, quotes the wait time, and calls visitors in Arabic and English.", hl: true },
  { icon: ShoppingBag, title: "Product recommendations", desc: "Listens to what a visitor wants and suggests the products or services that fit." },
  { icon: BookOpen, title: "Organisation knowledge", desc: "Answers come from your own knowledge base, so every visitor hears the same accurate information." },
  { icon: RefreshCw, title: "Adaptive learning", desc: "Useful answers she finds can be saved, so the next visitor gets them instantly." },
  { icon: Settings, title: "Fully configurable", desc: "Choose her voice, languages, uniform, camera settings and knowledge to suit your brand." },
];

const says = ["مرحباً! Hello! I can help in Arabic or English, whichever you prefer.", "Today's flights to Riyadh are on time. Shall I show the departures board?", "Happy to help. Just speak normally and I will answer out loud.", "Good morning! I saw you coming in. How can I help you today?", "Your token is A 027 for counter 3. The wait is about 6 minutes.", "For travel, our Platinum card includes lounge access. Want the details?", "Our office hours are 9 am to 6 pm, Sunday to Thursday.", "Good question. I have saved this answer for the next visitor.", "I can speak in this voice, wear your uniform and follow your brand."];

const deploy = [
  { n: "01", img: "/img/joya-deploy-kiosk-j-gn.webp", title: "Floor kiosk", desc: "Camera, mic, touch and token printer" },
  { n: "02", img: "/img/joya-deploy-screen-j-gn.webp", title: "Reception screen", desc: "Works with the displays you already have" },
  { n: "03", img: "/img/joya-deploy-phone-j-gn.webp", title: "Website & WhatsApp", desc: "The same Joya, on your website and WhatsApp" },
];

const faqs = [
  { q: "Does Joya understand Gulf Arabic dialects?", a: "Yes. Joya is tuned for Emirati, Saudi and wider Gulf Arabic as well as Modern Standard Arabic and English, and she replies in the visitor's language." },
  { q: "Where is visitor data stored?", a: "In the UAE or KSA, on our in region cloud or on your own servers. Data handling follows UAE and KSA PDPL." },
  { q: "Can Joya wear our brand uniform?", a: "Yes. Her uniform, colours, voice and greeting are all set to match your brand." },
  { q: "What hardware do we need?", a: "Our floor kiosk includes camera, mic, touch screen and token printer. Joya also runs on reception screens you already own and on your website." },
  { q: "How long does it take to go live?", a: "Most teams go live in a few weeks, once we load your knowledge and set up the kiosk." },
];

const privacy = [
  { h: "Visitor detection", p: "The camera is optional and set up by you. It detects that a person is near the kiosk so Joya can greet them. Joya does not identify people by face unless the client chooses to enable it and tells visitors clearly." },
  { h: "Saved answers and conversations", p: "Saved answers and conversation logs are stored in region, in the UAE or KSA, or on your own servers. You decide what is kept and for how long." },
  { h: "Live web lookup", p: "Web lookup is optional. When it is on, Joya sends only the question to the search service, never visitor details. Your customer data stays in region." },
];

const useCases = ["Hotel concierge", "Banking queue", "Hospital check in", "Mall wayfinding", "Government services", "Expo & tradeshow"];

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Joya",
    applicationCategory: "BusinessApplication", operatingSystem: "Kiosk, Web",
    description: "Bilingual Arabic and English AI receptionist and digital human for front desks in the GCC.",
    url: `${site.url}${path}`, image: `${site.url}/img/joya-device-icon.webp`, inLanguage: ["ar", "en"],
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Platforms", item: `${site.url}/platforms` },
      { "@type": "ListItem", position: 3, name: "Joya", item: `${site.url}${path}` },
    ],
  },
  {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function JoyaPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JoyaHero />

      {/* Features */}
      <FeatureCycler id="joya-features" title="Built for a smarter reception." lead="Joya understands what each visitor needs, talks with them naturally and gets them the right answer." img="/img/joya-kiosk-bd-gn.webp" tag="JOYA AT THE FRONT DESK" items={features.map((f, i) => ({ title: f.title, desc: f.desc, say: says[i] }))} />
      <JoyaLive c={{"title": "See Joya live.", "lead": "Joya already works a real front desk. Book a demo and our team will show her to you, on a kiosk or on your screen, answering about your own products, services and offices.", "steps": [["Book a demo", "Leave your details on the contact page."], ["We call you", "Our team calls within one working day to set a time."], ["Talk to her", "See Joya answer questions about your own business."]], "cta": "Book a demo", "href": "/contact", "capAr": "أهلاً بك! كيف أقدر أساعدك اليوم؟", "capEn": "Welcome! How can I help you today?", "label": "Joya talking to a visitor"}} />
      <FlowSteps id="joya-how" title="From hello to the right answer." lead="Every visit follows the same easy path, from the moment someone walks in to the last follow up question." steps={[{"t": "Visitor approaches", "d": "The optional camera notices someone walking up.", "img": "/img/joya-hero-airport.webp", "alt": "Travellers arriving at a Gulf airport hall where Joya waits"}, {"t": "A warm welcome", "d": "Joya says hello and asks how she can help.", "img": "/img/joya-mall-kiosk-gn.webp", "alt": "An Emirati couple greeted by Joya at a mall kiosk"}, {"t": "Ask a question", "d": "The visitor speaks in Arabic or English, or taps.", "img": "/img/pi-joya-gov-guidance-gn.webp", "alt": "A visitor in a kandura asking Joya a question at a service centre"}, {"t": "Joya understands", "d": "She works out what they need and finds it.", "img": "/img/pi-joya-bank-queue-gn.webp", "alt": "A visitor speaking with Joya at a bank kiosk"}, {"t": "A clear answer", "d": "From your own knowledge, with a token or directions if needed.", "img": "/img/pi-joya-gov-tokens-gn.webp", "alt": "A visitor taking a queue token from Joya"}]} />

      <ScenarioPlayer id="joya-scenarios" title={joyaCopy.en.title} intro={joyaCopy.en.intro} scenarios={joyaScenarios.en} devices={joyaDevices.en} labels={playerLabels.en} screen={{ cutouts: joyaUniforms, fallback: "/img/joya-gcc-hotel.webp", label: "Joya on the screen talking to the visitor" }} />
      <IndustryBands id="joya-band" title="Where Joya works." more="Learn more" items={joyaIndustries.en.map((x) => ({ id: x.id, name: x.label, desc: x.lead, href: `#joya-industries-${x.id}`, img: `/img/band-joya-${x.id}-gn.webp` }))} />
      <IndustryFeatures id="joya-industries" title={piCopy.joya.en.title} intro={piCopy.joya.en.intro} tabsLabel={piCopy.joya.en.tabs} industries={joyaIndustries.en} tall />

      {/* Conversation */}
      <section id="conversation" aria-labelledby="joya-conv" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <div data-reveal className="flex flex-1 flex-col gap-6">
            <Eyebrow>ARABIC + ENGLISH, NATURALLY</Eyebrow>
            <h2 id="joya-conv" className="h2 text-fg">Arabic. English. Both.</h2>
            <p className="max-w-[520px] text-[17px] leading-7 text-muted">Joya follows your visitors in either language.</p>
            <div className="group relative mt-2 aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[14px]"><Image src="/img/joya-mall-kiosk-gn.webp" alt="An Emirati couple talking to Joya on a kiosk in a Dubai mall" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" /></div>
          </div>
          <ConversationChat />
        </div>
      </section>

      {/* Deploy anywhere */}
      <section aria-labelledby="joya-deploy" className="section-y">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>WHERE JOYA WORKS</Eyebrow>
            <h2 id="joya-deploy" className="h2 text-fg">Kiosk, screen or website.</h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {deploy.map((d) => (
              <li key={d.n} data-reveal className="group relative flex h-[380px] flex-col justify-end gap-2 overflow-hidden rounded-sm p-7 lg:h-[440px]">
                <Image src={d.img} alt={`Joya on a ${d.title.toLowerCase()}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0)_45%,rgba(5,7,13,0.92)_100%)]" />
                <span className="relative font-mono text-[11px] tracking-[0.14em] text-primary">{d.n}</span>
                <h3 className="relative font-display text-2xl leading-[30px] font-bold text-white">{d.title}</h3>
                <p className="relative text-sm leading-[18px] text-white/70">{d.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Privacy and data */}
      <section id="privacy" aria-labelledby="joya-privacy" className="section-y border-t border-line">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-20">
          <div data-reveal className="flex flex-col gap-5 lg:w-[440px] lg:shrink-0">
            <Eyebrow>PRIVACY AND DATA</Eyebrow>
            <h2 id="joya-privacy" className="h2 text-fg">Clear about data.</h2>
            <p className="text-[15px] leading-6 text-muted">
              Read our full <Link href="/legal#privacy" className="text-accent underline underline-offset-2">privacy policy</Link>.
            </p>
            <div className="group relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-[14px]"><Image src="/img/why-data.webp" alt="An Emirati engineer checking servers in a data centre in the UAE" fill sizes="(min-width:1024px) 440px, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" /></div>
          </div>
          <ul className="flex flex-1 flex-col border-t border-line">
            {privacy.map((p, i) => (
              <li key={p.h} data-reveal className="group flex items-start gap-5 border-b border-line py-6">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-[14px] bg-[linear-gradient(160deg,#1a1c21,#0c0d10)] transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"><Image src={`/img/joya-privacy-${i + 1}.webp`} alt="" fill sizes="64px" className="ai-obj object-contain p-1.5" /></span>
                <div className="flex flex-col gap-2">
                <h3 className="font-display text-[19px] leading-6 font-bold text-fg">{p.h}</h3>
                <p className="text-[15px] leading-6 text-muted">{p.p}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="joya-faq" className="pb-24 lg:pb-40">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-20">
          <div data-reveal className="flex flex-col gap-5 lg:w-[440px] lg:shrink-0">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="joya-faq" className="h2 text-fg">Common questions.</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Demo form CTA (brand gradient, white text in both themes) */}
      <section aria-labelledby="joya-cta" className="bg-[linear-gradient(160deg,#087A5F_0%,var(--navy-900)_70%)] pt-24 pb-16 lg:pt-40">
        <div className="container-x flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div data-reveal className="flex flex-1 flex-col gap-7">
            <span className="font-mono text-xs tracking-[0.16em] text-[#E3EBEE]">[ SEE JOYA LIVE ]</span>
            <h2 id="joya-cta" className="h2 text-white">Talk to her yourself.</h2>
            <ol className="flex flex-col gap-4">
              {["Leave your details", "We call you within one working day", "Ask her anything, out loud or with a tap"].map((s, i) => (
                <li key={s} className="flex items-center gap-3.5">
                  <span className="font-mono text-[13px] text-[#0BB58C]">0{i + 1}</span>
                  <span className="text-base text-[#E3EBEE]">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <DemoForm useCases={useCases} />
        </div>
      </section>
    </>
  );
}
