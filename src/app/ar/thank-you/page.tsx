import { HeroPhoto } from "@/components/HeroPhoto";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Button } from "@/components/ui";
import { L } from "@/lib/i18n";
import { CheckMark } from "../../(site)/thank-you/_components/CheckMark";
import { ConversionPing } from "../../(site)/thank-you/_components/ConversionPing";

export const metadata = {
  ...pageMeta({
    title: "شكرًا لك: رسالتك لدى فريقنا",
    description: "شكرًا لتواصلك مع جلف نكست ديجيتال. سيرد عليك أحد كبار فريقنا خلال يوم عمل واحد. وفي الأثناء، اطلع على دراسات الحالة أو عد إلى الصفحة الرئيسية.",
    path: "/thank-you",
    locale: "ar",
    enTitle: "Thank You: Your Message Is With Our Team",
  }),
  robots: { index: false, follow: true },
};

const steps = [
  { when: "● الآن", cls: "text-success", text: "رسالتك لدى فريقنا" },
  { when: "خلال يوم عمل واحد", cls: "text-accent", text: "يرد عليك أحد كبار فريقنا" },
  { when: "خلال 5 أيام", cls: "text-subtle", text: "النطاق والجدول الزمني وعرض السعر" },
];

export default function ThankYouPageAr() {
  return (
    <section aria-labelledby="ty-title" className="isolate on-photo relative overflow-hidden pb-24 pt-40 lg:pb-40 lg:pt-[200px]">
      <HeroPhoto src="/img/home-cta-riyadh.webp" />
      <ConversionPing />
      <div className="container-x relative flex flex-col items-center gap-10 text-center">
        <CheckMark />
        <div className="flex flex-col items-center gap-5">
          <h1 id="ty-title" data-reveal className="h1 text-fg">تم استلام رسالتك.</h1>
          <p data-reveal className="lead text-body">الخطوة التالية: يرد عليك أحد كبار فريقنا خلال يوم عمل واحد.</p>
        </div>
        <ol data-reveal className="grid w-full max-w-[960px] grid-cols-1 rounded-sm border border-line-strong bg-surface text-start md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.text} className={`flex flex-col gap-2.5 p-7 ${i < 2 ? "border-b border-line md:border-b-0 md:border-e" : ""}`}>
              <span className={`text-[13px] font-semibold ${s.cls}`}>{s.when}</span>
              <span className="font-display text-lg font-bold leading-[22px] text-fg">{s.text}</span>
            </li>
          ))}
        </ol>
        <div data-reveal className="flex flex-wrap justify-center gap-3">
          <Button href={L("/", "ar")} icon="none">العودة إلى الرئيسية</Button>
          <Button href={L("/case-studies", "ar")} variant="secondary" icon="none">اقرأ دراسات الحالة</Button>
          {site.whatsapp && (
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-sm border border-[#0F6FA6] bg-[#0E3B2E] px-[26px] py-4 text-[15px] font-semibold text-[#4ADE80] transition-colors hover:border-[#4ADE80]">
              تحدث عبر واتساب <ArrowUpRight aria-hidden className="size-4 transition-transform rtl:-scale-x-100 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
