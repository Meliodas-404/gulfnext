import { FeatureCycler } from "@/components/FeatureCycler";
import { JoyaLive } from "@/components/JoyaLive";
import { FlowSteps } from "@/components/FlowSteps";
import { IndustryBands } from "@/components/IndustryBands";
import { IndustryFeatures } from "@/components/IndustryFeatures";
import { piCopy, joyaIndustries } from "@/content/productIndustries";
import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { joyaCopy, joyaScenarios, joyaUniforms, playerLabels, joyaDevices } from "@/content/scenarios";
import Image from "next/image";
import Link from "next/link";
import { Languages, Globe, Mic, Eye, ListOrdered, ShoppingBag, BookOpen, RefreshCw, Settings, type LucideIcon } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { L } from "@/lib/i18n";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui";
import { JoyaHero } from "@/app/(site)/platforms/joya/_components/JoyaHero";
import { ConversationChat, Faq, DemoForm } from "@/app/(site)/platforms/joya/_components/JoyaInteractive";

const path = "/platforms/joya";
const arUrl = `${site.url}/ar${path}`;
export const metadata = pageMeta({
  title: "جويا، موظفة استقبال بالذكاء الاصطناعي تتحدث العربية لدول الخليج",
  description: "جويا موظفة استقبال بالذكاء الاصطناعي تتحدث العربية والإنجليزية، ترحب بالزوار وتجيب من معرفتك الخاصة وتدير طابور الانتظار في دول الخليج.",
  path,
  locale: "ar",
  enTitle: "Joya, Arabic AI Receptionist for the GCC",
});


const features: { icon: LucideIcon; title: string; desc: string; hl?: boolean }[] = [
  { icon: Languages, title: "تواصل بلغتين", desc: "تتحدث العربية والإنجليزية بطلاقة، وترد على كل زائر باللغة التي يستخدمها." },
  { icon: Globe, title: "بحث مباشر اختياري على الويب", desc: "إذا فعّلته، يمكنها البحث عن معلومات عامة حديثة عندما يتجاوز السؤال محتواك." },
  { icon: Mic, title: "تقنية الصوت بالذكاء الاصطناعي", desc: "صوت طبيعي وودود، مع وجه حي يتحرك أثناء حديثها." },
  { icon: Eye, title: "رصد الزوار", desc: "كاميرا اختيارية تلاحظ اقتراب الأشخاص، فترحب بهم قبل أن ينطقوا بكلمة." },
  { icon: ListOrdered, title: "مدير طابور الانتظار بالذكاء الاصطناعي", desc: "تصدر أرقام الانتظار للشباك المناسب، وتحدد وقت الانتظار، وتنادي الزوار بالعربية والإنجليزية.", hl: true },
  { icon: ShoppingBag, title: "توصيات المنتجات", desc: "تستمع إلى ما يريده الزائر وتقترح المنتجات أو الخدمات المناسبة له." },
  { icon: BookOpen, title: "معرفة المؤسسة", desc: "تأتي الإجابات من قاعدة معرفتك الخاصة، فيسمع كل زائر المعلومات الدقيقة نفسها." },
  { icon: RefreshCw, title: "تعلم متكيف", desc: "يمكن حفظ الإجابات المفيدة التي تجدها، ليحصل عليها الزائر التالي فورًا." },
  { icon: Settings, title: "قابلة للتخصيص بالكامل", desc: "اختر صوتها ولغاتها وزيها وإعدادات الكاميرا ومعرفتها بما يناسب علامتك التجارية." },
];

const says = ["مرحباً! Hello! أساعدك بالعربية أو الإنجليزية، كما تفضل.", "رحلات اليوم إلى الرياض في موعدها. هل أعرض لك لوحة المغادرة؟", "يسعدني ذلك. تحدث بشكل طبيعي وسأجيبك بصوت مسموع.", "صباح الخير! لاحظت قدومك. كيف أقدر أساعدك اليوم؟", "رقمك A 027 للشباك 3. الانتظار نحو 6 دقائق.", "للسفر، تشمل بطاقتنا البلاتينية دخول الصالات. هل تريد التفاصيل؟", "ساعات العمل من 9 صباحاً حتى 6 مساءً، من الأحد إلى الخميس.", "سؤال جيد. حفظت هذه الإجابة للزائر التالي.", "أتحدث بهذا الصوت، وأرتدي زيكم، وأتبع هوية علامتكم."];

const deploy = [
  { n: "01", img: "/img/joya-deploy-kiosk-j-gn.webp", title: "كشك أرضي", desc: "كاميرا وميكروفون وشاشة لمس وطابعة أرقام", alt: "جويا على كشك أرضي" },
  { n: "02", img: "/img/joya-deploy-screen-j-gn.webp", title: "شاشة الاستقبال", desc: "تعمل مع الشاشات الموجودة لديك", alt: "جويا على شاشة الاستقبال" },
  { n: "03", img: "/img/joya-deploy-phone-j-gn.webp", title: "الموقع الإلكتروني وواتساب", desc: "جويا نفسها، على موقعك الإلكتروني وواتساب", alt: "جويا على الموقع الإلكتروني وواتساب" },
];

const faqs = [
  { q: "هل تفهم جويا اللهجات الخليجية؟", a: "نعم. جويا مهيأة للهجة الإماراتية والسعودية واللهجات الخليجية عمومًا، إلى جانب العربية الفصحى والإنجليزية، وترد بلغة الزائر." },
  { q: "أين تُخزَّن بيانات الزوار؟", a: "في الإمارات أو السعودية، على سحابتنا داخل المنطقة أو على خوادمك الخاصة. ويتبع التعامل مع البيانات قوانين حماية البيانات الشخصية في الإمارات والسعودية." },
  { q: "هل يمكن أن ترتدي جويا زي علامتنا التجارية؟", a: "نعم. يُضبط زيها وألوانها وصوتها وتحيتها جميعًا لتتوافق مع علامتك التجارية." },
  { q: "ما الأجهزة التي نحتاجها؟", a: "يتضمن كشكنا الأرضي كاميرا وميكروفونًا وشاشة لمس وطابعة أرقام. وتعمل جويا أيضًا على شاشات الاستقبال التي تملكها وعلى موقعك الإلكتروني." },
  { q: "كم يستغرق التشغيل الفعلي؟", a: "تبدأ معظم الفرق التشغيل خلال أسابيع قليلة، بعد تحميل معرفتك وتجهيز الكشك." },
];

const privacy = [
  { h: "رصد الزوار", p: "الكاميرا اختيارية وأنت من يضبطها. فهي ترصد وجود شخص قرب الكشك لتتمكن جويا من الترحيب به. ولا تتعرف جويا على الأشخاص من وجوههم إلا إذا اختار العميل تفعيل ذلك وأبلغ الزوار بوضوح." },
  { h: "الإجابات المحفوظة والمحادثات", p: "تُخزَّن الإجابات المحفوظة وسجلات المحادثات داخل المنطقة، في الإمارات أو السعودية، أو على خوادمك الخاصة. وأنت تقرر ما يُحتفظ به ولأي مدة." },
  { h: "البحث المباشر على الويب", p: "البحث على الويب اختياري. وعند تفعيله، ترسل جويا السؤال فقط إلى خدمة البحث، ولا ترسل بيانات الزوار أبدًا. وتبقى بيانات عملائك داخل المنطقة." },
];

const useCases = ["كونسيرج الفندق", "طابور البنك", "تسجيل الوصول في المستشفى", "إرشاد المراكز التجارية", "الخدمات الحكومية", "المعارض والفعاليات"];

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "جويا", alternateName: "Joya",
    applicationCategory: "BusinessApplication", operatingSystem: "Kiosk, Web",
    description: "موظفة استقبال بالذكاء الاصطناعي وإنسان رقمي يتحدث العربية والإنجليزية لمكاتب الاستقبال في دول الخليج.",
    url: arUrl, image: `${site.url}/img/joya-device-icon.webp`, inLanguage: "ar",
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList", inLanguage: "ar",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${site.url}/ar` },
      { "@type": "ListItem", position: 2, name: "المنصات", item: `${site.url}/ar/platforms` },
      { "@type": "ListItem", position: 3, name: "جويا", item: arUrl },
    ],
  },
  {
    "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function JoyaPageAr() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JoyaHero />

      {/* Features */}
      <FeatureCycler id="joya-features" title="مصممة لاستقبال أذكى." lead="تفهم جويا ما يحتاجه كل زائر، وتتحدث معه بشكل طبيعي، وتوصله إلى الإجابة الصحيحة." img="/img/joya-kiosk-bd-gn.webp" tag="جويا في مكتب الاستقبال" items={features.map((f, i) => ({ title: f.title, desc: f.desc, say: says[i] }))} />
      <JoyaLive c={{"title": "شاهد جويا مباشرة.", "lead": "تعمل جويا بالفعل في مكتب استقبال حقيقي. احجز عرضاً وسيعرضها فريقنا عليك على كشك أو على شاشتك، وهي تجيب عن منتجاتك وخدماتك ومكاتبك.", "steps": [["احجز عرضاً", "اترك بياناتك في صفحة التواصل."], ["نتصل بك", "يتصل بك فريقنا خلال يوم عمل واحد لتحديد موعد."], ["تحدث معها", "شاهد جويا تجيب عن أسئلة حول عملك."]], "cta": "احجز عرضاً", "href": "/ar/contact", "capAr": "أهلاً بك! كيف أقدر أساعدك اليوم؟", "capEn": "Welcome! How can I help you today?", "label": "جويا تتحدث مع زائر"}} />
      <FlowSteps id="joya-how" title="من التحية إلى الإجابة الصحيحة." lead="كل زيارة تتبع المسار السهل نفسه، من لحظة الدخول حتى آخر سؤال." steps={[{"t": "يقترب الزائر", "d": "تلاحظ الكاميرا الاختيارية اقتراب شخص ما.", "img": "/img/joya-hero-airport.webp", "alt": "مسافرون يصلون إلى صالة مطار خليجي حيث تنتظر جويا"}, {"t": "ترحيب دافئ", "d": "تلقي جويا التحية وتسأل كيف تساعد.", "img": "/img/joya-mall-kiosk-gn.webp", "alt": "زوجان إماراتيان تستقبلهما جويا عند كشك في مركز تسوق"}, {"t": "طرح سؤال", "d": "يتحدث الزائر بالعربية أو الإنجليزية، أو يلمس الشاشة.", "img": "/img/pi-joya-gov-guidance-gn.webp", "alt": "زائر يسأل جويا في مركز خدمة"}, {"t": "جويا تفهم", "d": "تحدد ما يحتاجه وتجده.", "img": "/img/pi-joya-bank-queue-gn.webp", "alt": "زائرة تتحدث مع جويا عند كشك بنك"}, {"t": "إجابة واضحة", "d": "من معرفتك، مع رقم انتظار أو اتجاهات عند الحاجة.", "img": "/img/pi-joya-gov-tokens-gn.webp", "alt": "زائر يأخذ رقم انتظار من جويا"}]} />

      <ScenarioPlayer id="joya-scenarios" title={joyaCopy.ar.title} intro={joyaCopy.ar.intro} scenarios={joyaScenarios.ar} devices={joyaDevices.ar} labels={playerLabels.ar} screen={{ cutouts: joyaUniforms, fallback: "/img/joya-gcc-hotel.webp", label: "جويا على الشاشة تتحدث مع الزائر" }} />
      <IndustryBands id="joya-band" rtl title="أين تعمل جويا." more="اعرف المزيد" items={joyaIndustries.ar.map((x) => ({ id: x.id, name: x.label, desc: x.lead, href: `#joya-industries-${x.id}`, img: `/img/band-joya-${x.id}-gn.webp` }))} />
      <IndustryFeatures id="joya-industries" title={piCopy.joya.ar.title} intro={piCopy.joya.ar.intro} tabsLabel={piCopy.joya.ar.tabs} industries={joyaIndustries.ar} tall />

      {/* Conversation */}
      <section id="conversation" aria-labelledby="joya-conv" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <div data-reveal className="flex flex-1 flex-col gap-6">
            <Eyebrow>العربية والإنجليزية، بكل سلاسة</Eyebrow>
            <h2 id="joya-conv" className="h2 text-fg">العربية. الإنجليزية. كلتاهما.</h2>
            <p className="max-w-[520px] text-[17px] leading-7 text-muted">تتابع جويا زوارك بأي من اللغتين.</p>
            <div className="group relative mt-2 aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[14px]"><Image src="/img/joya-mall-kiosk-gn.webp" alt="زوجان إماراتيان يتحدثان مع جويا على كشك في مركز تسوق في دبي" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" /></div>
          </div>
          <ConversationChat />
        </div>
      </section>

      {/* Deploy anywhere */}
      <section aria-labelledby="joya-deploy" className="section-y">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>أين تعمل جويا</Eyebrow>
            <h2 id="joya-deploy" className="h2 text-fg">كشك أو شاشة أو موقع إلكتروني.</h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {deploy.map((d) => (
              <li key={d.n} data-reveal className="group relative flex h-[380px] flex-col justify-end gap-2 overflow-hidden rounded-sm p-7 lg:h-[440px]">
                <Image src={d.img} alt={d.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0)_45%,rgba(5,7,13,0.92)_100%)]" />
                <span className="relative font-mono text-[11px] tracking-[0.14em] text-primary">{d.n}</span>
                <h3 className="relative font-display text-2xl leading-[34px] font-bold text-white">{d.title}</h3>
                <p className="relative text-sm leading-[22px] text-white/70">{d.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Privacy and data */}
      <section id="privacy" aria-labelledby="joya-privacy" className="section-y border-t border-line">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-20">
          <div data-reveal className="flex flex-col gap-5 lg:w-[440px] lg:shrink-0">
            <Eyebrow>الخصوصية والبيانات</Eyebrow>
            <h2 id="joya-privacy" className="h2 text-fg">وضوح تام بشأن البيانات.</h2>
            <p className="text-[15px] leading-6 text-muted">
              اطلع على <Link href={L("/legal#privacy", "ar")} className="text-accent underline underline-offset-2">سياسة الخصوصية</Link> كاملة.
            </p>
            <div className="group relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-[14px]"><Image src="/img/why-data.webp" alt="مهندس إماراتي يتفقد الخوادم في مركز بيانات في الإمارات" fill sizes="(min-width:1024px) 440px, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" /></div>
          </div>
          <ul className="flex flex-1 flex-col border-t border-line">
            {privacy.map((p, i) => (
              <li key={p.h} data-reveal className="group flex items-start gap-5 border-b border-line py-6">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-[14px] bg-[linear-gradient(160deg,#1a1c21,#0c0d10)] transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"><Image src={`/img/joya-privacy-${i + 1}.webp`} alt="" fill sizes="64px" className="ai-obj object-contain p-1.5" /></span>
                <div className="flex flex-col gap-2">
                <h3 className="font-display text-[19px] leading-7 font-bold text-fg">{p.h}</h3>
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
            <Eyebrow>الأسئلة الشائعة</Eyebrow>
            <h2 id="joya-faq" className="h2 text-fg">أسئلة متكررة.</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Demo form CTA (brand gradient, white text in both themes) */}
      <section aria-labelledby="joya-cta" className="bg-[linear-gradient(160deg,#087A5F_0%,var(--navy-900)_70%)] pt-24 pb-16 lg:pt-40">
        <div className="container-x flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div data-reveal className="flex flex-1 flex-col gap-7">
            <span className="font-mono text-xs tracking-[0.16em] text-[#E3EBEE]">[ شاهد جويا مباشرة ]</span>
            <h2 id="joya-cta" className="h2 text-white">تحدث إليها بنفسك.</h2>
            <ol className="flex flex-col gap-4">
              {["اترك بياناتك", "نتصل بك خلال يوم عمل واحد", "اسألها أي شيء، بصوتك أو بلمسة"].map((s, i) => (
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
