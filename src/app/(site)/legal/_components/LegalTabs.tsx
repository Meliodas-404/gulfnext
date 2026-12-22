"use client";
import { HeroPhoto } from "@/components/HeroPhoto";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type MutableRefObject } from "react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

type TabId = "privacy" | "terms" | "cookies";
type Doc = { label: string; title: string; summary: string[]; sections: { h: string; p: string }[] };

const docs: Record<TabId, Doc> = {
  privacy: {
    label: "Privacy",
    title: "Privacy policy.",
    summary: ["We collect only what we need to reply to you and run this site.", "We aim to keep data in the UAE or Saudi Arabia.", "We do not sell personal data. You can ask us to see, correct or delete it."],
    sections: [
      { h: "Who we are", p: `This policy covers the website of ${site.legalName}, registered in Dubai, United Arab Emirates. We are the controller of personal data collected through this site. It is written to meet the UAE Personal Data Protection Law (Federal Decree Law No. 45 of 2021) and the Saudi Personal Data Protection Law.` },
      { h: "Data we collect", p: "Details you give us in forms: name, work email, phone, company, role and your message. Technical data such as browser type, pages visited and an approximate location, only if you accept analytics cookies. We do not ask for sensitive personal data through this site." },
      { h: "Why we use it", p: "To reply to your enquiry, arrange demos, assess partner and job applications, keep the site secure and, with your consent, understand how the site is used. Our legal bases are your consent, steps you ask us to take before a contract, and our legitimate interest in running a secure business website." },
      { h: "Where data is stored", p: "Enquiry data is stored with service providers we select for security and, where available, in region hosting in the UAE or Saudi Arabia. If data must be transferred outside these countries, we do so only where the law allows it and with suitable safeguards in place." },
      { h: "Sharing", p: "We share data only with providers who help us run this site and reply to you, such as hosting, email and analytics, under written agreements. We may disclose data if the law requires it. We never sell personal data." },
      { h: "How long we keep it", p: "Enquiries are kept for up to 24 months after our last contact, unless a contract or the law requires longer. Job applications are kept for up to 12 months. Analytics data is kept for up to 14 months." },
      { h: "Your rights", p: "You can ask to access, correct, delete or receive a copy of your data, object to or restrict its use, and withdraw consent at any time. You may also complain to the UAE Data Office or the Saudi Data and AI Authority (SDAIA)." },
      { h: "Contact", p: `For privacy questions and data requests, email ${site.email}. We aim to reply within 30 days.` },
    ],
  },
  terms: {
    label: "Terms",
    title: "Terms of use.",
    summary: ["Use this site fairly and lawfully.", "Our content and brands belong to us.", "Project work is governed by a separate signed agreement."],
    sections: [
      { h: "About these terms", p: `These terms apply to your use of this website, operated by ${site.legalName}, Dubai, United Arab Emirates. By using the site you accept them. If you do not agree, please do not use the site.` },
      { h: "Using this site", p: "You may browse, share and link to this site. Do not copy it at scale, scrape it, test it for weaknesses without permission, upload harmful code, or use it to send spam or unlawful content." },
      { h: "Our content", p: "Text, images, logos and platform names such as Joya, Business Brain and Beto are owned by GulfNext Digital or used with permission. You may not reuse them without our written consent." },
      { h: "No advice or offer", p: "Content on this site is general information. It is not a quote, an offer or professional advice for your situation. Any services we provide are governed by a signed agreement." },
      { h: "Links to other sites", p: "We may link to sites we do not control. We are not responsible for their content or privacy practices." },
      { h: "Liability", p: "We work to keep the site accurate and available, but we provide it as is. To the extent the law allows, we are not liable for losses arising from your use of the site." },
      { h: "Changes", p: "We may update these terms. The date at the top of this page shows when they last changed." },
      { h: "Governing law", p: "These terms are governed by the laws of the United Arab Emirates as applied in Dubai. Disputes go to the courts of Dubai unless a signed agreement says otherwise." },
    ],
  },
  cookies: {
    label: "Cookies",
    title: "Cookie policy.",
    summary: ["Necessary cookies keep the site working.", "Analytics and marketing cookies run only if you say yes.", "You can change your choice at any time."],
    sections: [
      { h: "What cookies are", p: "Cookies are small files a website stores in your browser. We also use similar browser storage. This policy explains which ones we use and how to control them." },
      { h: "Necessary", p: "These remember your theme, language and cookie choice and keep forms secure. The site cannot work properly without them, so they are always on. They do not build a profile of you." },
      { h: "Analytics", p: "With your consent we use Google Analytics 4 to measure visits and improve pages. It loads only after you accept analytics cookies. If you decline, it does not load." },
      { h: "Marketing", p: "Marketing cookies would help us measure campaigns. They are off unless you accept them, and we do not use them today without your consent." },
      { h: "Consent banner", p: "On your first visit a banner asks for your choice. You can accept all, reject all or choose by category. Rejecting is as easy as accepting." },
      { h: "Changing your choice", p: "Use the Cookie settings link in the footer of any page, or the button below, to change your choice at any time. You can also clear cookies in your browser settings." },
    ],
  },
};
const em = <span dir="ltr">{site.email}</span>;
type DocAr = { label: string; title: string; summary: string[]; sections: { h: string; p: ReactNode }[] };
const docsAr: Record<TabId, DocAr> = {
  privacy: {
    label: "الخصوصية",
    title: "سياسة الخصوصية.",
    summary: ["لا نجمع إلا ما نحتاجه للرد عليك وتشغيل هذا الموقع.", "نسعى إلى حفظ البيانات داخل الإمارات أو المملكة العربية السعودية.", "لا نبيع البيانات الشخصية، ويمكنك أن تطلب منا الاطلاع عليها أو تصحيحها أو حذفها."],
    sections: [
      { h: "من نحن", p: <>تسري هذه السياسة على الموقع الإلكتروني لشركة <span dir="ltr">{site.legalName}</span>، المسجلة في دبي، الإمارات العربية المتحدة. ونحن المتحكم في البيانات الشخصية التي تُجمع عبر هذا الموقع. وقد أُعدت هذه السياسة بما يتوافق مع قانون حماية البيانات الشخصية في دولة الإمارات (المرسوم بقانون اتحادي رقم 45 لسنة 2021) ونظام حماية البيانات الشخصية في المملكة العربية السعودية.</> },
      { h: "البيانات التي نجمعها", p: "البيانات التي تقدمها لنا في النماذج: الاسم والبريد الإلكتروني للعمل والهاتف والشركة والمسمى الوظيفي ورسالتك. والبيانات التقنية مثل نوع المتصفح والصفحات التي زرتها والموقع التقريبي، وذلك فقط إذا قبلت ملفات الارتباط التحليلية. ولا نطلب أي بيانات شخصية حساسة عبر هذا الموقع." },
      { h: "أغراض الاستخدام", p: "للرد على استفسارك، وترتيب العروض التوضيحية، وتقييم طلبات الشراكة والتوظيف، والحفاظ على أمن الموقع، وفهم كيفية استخدامه بموافقتك. وتستند معالجتنا إلى موافقتك، أو إلى الخطوات التي تطلب منا اتخاذها قبل إبرام عقد، أو إلى مصلحتنا المشروعة في تشغيل موقع أعمال آمن." },
      { h: "مكان حفظ البيانات", p: "تُحفظ بيانات الاستفسارات لدى مزودي خدمات نختارهم وفق معايير الأمان، وفي مراكز استضافة داخل الإمارات أو المملكة العربية السعودية متى توفر ذلك. وإذا اقتضى الأمر نقل البيانات خارج هاتين الدولتين، فلا نقوم بذلك إلا حيث يسمح القانون ومع توفير الضمانات المناسبة." },
      { h: "مشاركة البيانات", p: "لا نشارك البيانات إلا مع المزودين الذين يساعدوننا في تشغيل هذا الموقع والرد عليك، مثل خدمات الاستضافة والبريد الإلكتروني والتحليلات، وذلك بموجب اتفاقيات مكتوبة. وقد نفصح عن البيانات إذا اقتضى القانون ذلك. ولا نبيع البيانات الشخصية أبدًا." },
      { h: "مدة الاحتفاظ", p: "نحتفظ بالاستفسارات لمدة تصل إلى 24 شهرًا من آخر تواصل بيننا، ما لم يقتضِ عقد أو القانون مدة أطول. ونحتفظ بطلبات التوظيف لمدة تصل إلى 12 شهرًا، وببيانات التحليلات لمدة تصل إلى 14 شهرًا." },
      { h: "حقوقك", p: "يحق لك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها أو الحصول على نسخة منها، والاعتراض على استخدامها أو تقييده، وسحب موافقتك في أي وقت. كما يحق لك تقديم شكوى إلى مكتب البيانات في الإمارات أو إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)." },
      { h: "التواصل", p: <>للاستفسارات المتعلقة بالخصوصية وطلبات البيانات، راسلنا على {em}. ونسعى إلى الرد خلال 30 يومًا.</> },
    ],
  },
  terms: {
    label: "الشروط",
    title: "شروط الاستخدام.",
    summary: ["استخدم هذا الموقع بإنصاف وبما يتفق مع القانون.", "محتوانا وعلاماتنا التجارية ملك لنا.", "تخضع أعمال المشاريع لاتفاقية مستقلة موقعة."],
    sections: [
      { h: "عن هذه الشروط", p: <>تسري هذه الشروط على استخدامك لهذا الموقع الذي تديره شركة <span dir="ltr">{site.legalName}</span>، دبي، الإمارات العربية المتحدة. وباستخدامك الموقع فإنك تقبل هذه الشروط، وإن لم توافق عليها فيرجى عدم استخدام الموقع.</> },
      { h: "استخدام الموقع", p: "يمكنك تصفح هذا الموقع ومشاركته ووضع روابط إليه. ولا يجوز نسخه على نطاق واسع، أو استخراج بياناته آليًا، أو اختبار ثغراته دون إذن، أو رفع شيفرات ضارة، أو استخدامه لإرسال رسائل مزعجة أو محتوى مخالف للقانون." },
      { h: "محتوانا", p: "النصوص والصور والشعارات وأسماء المنصات مثل جويا وبزنس برين وبيتو مملوكة لجلف نكست ديجيتال أو مستخدمة بإذن. ولا يجوز إعادة استخدامها دون موافقتنا الكتابية." },
      { h: "لا يُعد المحتوى مشورة أو عرضًا", p: "المحتوى المنشور على هذا الموقع معلومات عامة، ولا يُعد عرض سعر أو عرضًا تعاقديًا أو مشورة مهنية تخص حالتك. وتخضع أي خدمات نقدمها لاتفاقية موقعة." },
      { h: "روابط إلى مواقع أخرى", p: "قد نضع روابط إلى مواقع لا نتحكم فيها، ولسنا مسؤولين عن محتواها أو ممارساتها المتعلقة بالخصوصية." },
      { h: "المسؤولية", p: "نحرص على أن يكون الموقع دقيقًا ومتاحًا، لكننا نقدمه على حالته. وفي الحدود التي يسمح بها القانون، لا نتحمل المسؤولية عن أي خسائر تنشأ عن استخدامك للموقع." },
      { h: "التعديلات", p: "قد نحدّث هذه الشروط، ويبين التاريخ في أعلى هذه الصفحة موعد آخر تعديل عليها." },
      { h: "القانون الواجب التطبيق", p: "تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة كما تُطبق في دبي، وتختص محاكم دبي بنظر أي نزاع ما لم تنص اتفاقية موقعة على خلاف ذلك." },
    ],
  },
  cookies: {
    label: "ملفات الارتباط",
    title: "سياسة ملفات الارتباط.",
    summary: ["ملفات الارتباط الضرورية تحافظ على عمل الموقع.", "لا تعمل ملفات الارتباط التحليلية والتسويقية إلا بموافقتك.", "يمكنك تغيير اختيارك في أي وقت."],
    sections: [
      { h: "ما ملفات الارتباط", p: "ملفات الارتباط ملفات صغيرة يحفظها الموقع في متصفحك، ونستخدم كذلك وسائل تخزين مماثلة في المتصفح. وتوضح هذه السياسة ما نستخدمه منها وكيف يمكنك التحكم فيه." },
      { h: "الضرورية", p: "تتذكر هذه الملفات المظهر واللغة واختيارك بشأن ملفات الارتباط، وتحافظ على أمان النماذج. ولا يعمل الموقع بشكل سليم من دونها، لذا فهي مفعلة دائمًا، ولا تُستخدم لبناء ملف تعريفي عنك." },
      { h: "التحليلية", p: "بموافقتك نستخدم Google Analytics 4 لقياس الزيارات وتحسين الصفحات. ولا يُحمَّل إلا بعد قبولك ملفات الارتباط التحليلية، وإذا رفضت فلن يُحمَّل." },
      { h: "التسويقية", p: "تساعدنا ملفات الارتباط التسويقية على قياس الحملات. وهي معطلة ما لم تقبلها، ولا نستخدمها حاليًا دون موافقتك." },
      { h: "شريط الموافقة", p: "في زيارتك الأولى يطلب منك شريط اختيارك. ويمكنك قبول الكل أو رفض الكل أو الاختيار حسب الفئة، والرفض بنفس سهولة القبول." },
      { h: "تغيير اختيارك", p: "استخدم رابط إعدادات ملفات الارتباط في تذييل أي صفحة، أو الزر أدناه، لتغيير اختيارك في أي وقت. ويمكنك أيضًا حذف ملفات الارتباط من إعدادات متصفحك." },
    ],
  },
};
const versionsAr = [{ v: "الإصدار 1.0", date: "17 ديسمبر 2026", note: "النشر الأول." }];

const versions = [{ v: "v1.0", date: "17 December 2026", note: "First published." }];
const ids = Object.keys(docs) as TabId[];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export function LegalTabs() {
  const ar = localeFromPath(usePathname() || "/") === "ar";
  const [tab, setTab] = useState<TabId>("privacy");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (ids.includes(h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const select = (id: TabId, focus = false) => {
    setTab(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) refs.current[id]?.focus();
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = ids.length;
    const map: Record<string, number> = { [ar ? "ArrowLeft" : "ArrowRight"]: (i + 1) % n, [ar ? "ArrowRight" : "ArrowLeft"]: (i - 1 + n) % n, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    select(ids[map[e.key]], true);
  };

  if (ar) return <LegalAr tab={tab} select={select} onKey={onKey} refs={refs} />;

  const doc = docs[tab];
  const toc = doc.sections.map((s) => s.h);

  return (
    <section aria-labelledby="legal-title" className="overflow-x-clip pb-24 pt-[150px] lg:pb-40 lg:pt-[200px]">
      <div className="container-x flex flex-col gap-12">
        <div className="on-photo relative isolate flex min-h-[220px] flex-col gap-8 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div aria-hidden className="absolute -top-[200px] bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2"><HeroPhoto src="/img/sec-nda.webp" /></div>
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow>Legal</Eyebrow></div>
            <h1 id="legal-title" data-reveal className="h1 text-fg">{doc.title}</h1>
          </div>
          <div data-reveal className="flex flex-col items-start gap-3.5 lg:items-end">
            <div role="tablist" aria-label="Legal documents" className="flex gap-0.5 rounded-sm border border-line-strong p-1">
              {ids.map((id, i) => (
                <button key={id} ref={(el) => { refs.current[id] = el; }} role="tab" type="button" id={`tab-${id}`}
                  aria-selected={tab === id} aria-controls={`panel-${id}`} tabIndex={tab === id ? 0 : -1}
                  onClick={() => select(id)} onKeyDown={(e) => onKey(e, i)}
                  className={clsx("rounded-sm px-4 py-2.5 text-sm leading-[18px] transition-colors",
                    tab === id ? "bg-primary font-semibold text-on-primary" : "text-fg hover:bg-surface")}>
                  {docs[id].label}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs leading-4 text-subtle">Last updated: 17 December 2026</p>
          </div>
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="flex flex-col gap-12 focus-visible:outline-offset-8 lg:flex-row lg:gap-20">
          <nav aria-label="On this page" className="hidden lg:block lg:w-[220px] lg:shrink-0">
            <ol className="sticky top-28 flex flex-col gap-1.5">
              {toc.map((t, i) => (
                <li key={t}>
                  <a href={`#${tab}-${slug(t)}`} onClick={(e) => { e.preventDefault(); document.getElementById(`${tab}-${slug(t)}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                    className="block py-2 pl-3.5 text-sm leading-[18px] text-muted transition-colors hover:text-accent">
                    {i + 1}. {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div id={tab} className="flex max-w-[760px] flex-1 scroll-mt-28 flex-col gap-7">
            <div id={`${tab}-summary`} className="flex scroll-mt-28 flex-col gap-3.5 rounded-sm border-l-2 border-primary bg-surface p-7">
              <h2 className="font-mono text-[11px] font-normal tracking-[0.14em] text-accent">IN PLAIN WORDS</h2>
              <ul className="flex flex-col gap-3.5">
                {doc.summary.map((s) => <li key={s} className="text-[17px] leading-7 text-fg"><span aria-hidden className="text-accent">› </span>{s}</li>)}
              </ul>
            </div>
            {doc.sections.map((s, i) => (
              <div key={s.h} id={`${tab}-${slug(s.h)}`} className="flex scroll-mt-28 flex-col gap-7">
                <h2 className="border-t border-line pt-6 font-display text-[26px] font-medium leading-8 text-fg">{i + 1}. {s.h}</h2>
                <p className="text-[17px] leading-[29px] text-body">{s.p}</p>
              </div>
            ))}
            {tab === "cookies" && (
              <button type="button" onClick={() => window.dispatchEvent(new Event("gn:cookies"))}
                className="w-fit rounded-sm bg-primary px-[26px] py-4 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">
                Manage cookie preferences
              </button>
            )}
            <div className="flex flex-col gap-3 border-t border-line pt-6 text-[15px] leading-6 text-body">
              <p>{site.legalName}, Dubai, United Arab Emirates. Contact: <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-2">{site.email}</a></p>
              <h2 className="font-display text-lg font-medium text-fg">Policy versions</h2>
              <ul>{versions.map((v) => <li key={v.v}>{v.v}, {v.date}: {v.note}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LegalAr({ tab, select, onKey, refs }: {
  tab: TabId; select: (id: TabId) => void; onKey: (e: KeyboardEvent, i: number) => void;
  refs: MutableRefObject<Record<string, HTMLButtonElement | null>>;
}) {
  const doc = docsAr[tab];
  // Anchor ids reuse the English headings so deep links match across languages.
  const anchor = (i: number) => `${tab}-${slug(docs[tab].sections[i].h)}`;
  return (
    <section aria-labelledby="legal-title" className="overflow-x-clip pb-24 pt-[150px] lg:pb-40 lg:pt-[200px]">
      <div className="container-x flex flex-col gap-12">
        <div className="on-photo relative isolate flex min-h-[220px] flex-col gap-8 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div aria-hidden className="absolute -top-[200px] bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2"><HeroPhoto src="/img/sec-nda.webp" /></div>
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow>قانوني</Eyebrow></div>
            <h1 id="legal-title" data-reveal className="h1 text-fg">{doc.title}</h1>
          </div>
          <div data-reveal className="flex flex-col items-start gap-3.5 lg:items-end">
            <div role="tablist" aria-label="الوثائق القانونية" className="flex gap-0.5 rounded-sm border border-line-strong p-1">
              {ids.map((id, i) => (
                <button key={id} ref={(el) => { refs.current[id] = el; }} role="tab" type="button" id={`tab-${id}`}
                  aria-selected={tab === id} aria-controls={`panel-${id}`} tabIndex={tab === id ? 0 : -1}
                  onClick={() => select(id)} onKeyDown={(e) => onKey(e, i)}
                  className={clsx("rounded-sm px-4 py-2.5 text-sm leading-[18px] transition-colors",
                    tab === id ? "bg-primary font-semibold text-on-primary" : "text-fg hover:bg-surface")}>
                  {docsAr[id].label}
                </button>
              ))}
            </div>
            <p className="text-xs leading-4 text-subtle">آخر تحديث: 17 ديسمبر 2026</p>
          </div>
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="flex flex-col gap-12 focus-visible:outline-offset-8 lg:flex-row lg:gap-20">
          <nav aria-label="في هذه الصفحة" className="hidden lg:block lg:w-[220px] lg:shrink-0">
            <ol className="sticky top-28 flex flex-col gap-1.5">
              {doc.sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#${anchor(i)}`} onClick={(e) => { e.preventDefault(); document.getElementById(anchor(i))?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                    className="block py-2 ps-3.5 text-sm leading-[18px] text-muted transition-colors hover:text-accent">
                    {i + 1}. {s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div id={tab} className="flex max-w-[760px] flex-1 scroll-mt-28 flex-col gap-7">
            <div id={`${tab}-summary`} className="flex scroll-mt-28 flex-col gap-3.5 rounded-sm border-s-2 border-primary bg-surface p-7">
              <h2 className="text-[13px] font-semibold text-accent">بكلمات بسيطة</h2>
              <ul className="flex flex-col gap-3.5">
                {doc.summary.map((s) => <li key={s} className="text-[17px] leading-7 text-fg"><span aria-hidden className="text-accent">‹ </span>{s}</li>)}
              </ul>
            </div>
            {doc.sections.map((s, i) => (
              <div key={s.h} id={anchor(i)} className="flex scroll-mt-28 flex-col gap-7">
                <h2 className="border-t border-line pt-6 font-display text-[26px] font-medium leading-8 text-fg">{i + 1}. {s.h}</h2>
                <p className="text-[17px] leading-[29px] text-body">{s.p}</p>
              </div>
            ))}
            {tab === "cookies" && (
              <button type="button" onClick={() => window.dispatchEvent(new Event("gn:cookies"))}
                className="w-fit rounded-sm bg-primary px-[26px] py-4 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">
                إدارة تفضيلات ملفات الارتباط
              </button>
            )}
            <div className="flex flex-col gap-3 border-t border-line pt-6 text-[15px] leading-6 text-body">
              <p><span dir="ltr">{site.legalName}</span>، دبي، الإمارات العربية المتحدة. للتواصل: <a href={`mailto:${site.email}`} dir="ltr" className="text-accent underline underline-offset-2">{site.email}</a></p>
              <h2 className="font-display text-lg font-medium text-fg">إصدارات السياسة</h2>
              <ul>{versionsAr.map((v) => <li key={v.v}>{v.v}، {v.date}: {v.note}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
