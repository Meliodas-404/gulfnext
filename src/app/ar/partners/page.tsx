import Image from "next/image";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { Button, Eyebrow } from "@/components/ui";
import { L } from "@/lib/i18n";

export const metadata = pageMeta({
  title: "برنامج الشركاء",
  description: "انضم إلى برنامج شركاء جلف نكست ديجيتال. أعد بيع جويا وبزنس برين وبيتو أو أحِل عملاءها في أنحاء الخليج. نناقش الشروط التجارية بشكل خاص.",
  path: "/partners",
  locale: "ar",
  enTitle: "Partner Programme",
});

const types = ["مكاملو الأنظمة", "موزعو تقنية المعلومات", "شركات الاستشارات الإدارية", "موردو السحابة والأجهزة", "مشغلو الاتصالات", "مكاملو الأكشاك والأنظمة السمعية والبصرية"];

const typeImg = ["/img/partner-si.webp", "/img/partner-dist.webp", "/img/partner-consult.webp", "/img/partner-cloud.webp", "/img/partner-telecom.webp", "/img/partner-kiosk.webp"];

const steps = [
  ["قدّم طلبك", "أرسل لنا استفسارًا قصيرًا."],
  ["تحدّث مع فريقنا", "نناقش مدى التوافق والشروط التجارية بشكل خاص."],
  ["احصل على التدريب", "تأهيل في المبيعات والجوانب التقنية."],
  ["أغلق صفقتك الأولى", "وفريقنا إلى جانبك."],
];

export default function PartnersPageAr() {
  return (
    <>
      <section aria-labelledby="partner-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_20%_30%,var(--navy)_0%,var(--bg)_70%)] pb-24 pt-[140px] lg:pt-[170px]">
        <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>برنامج الشركاء</Eyebrow></div>
            <h1 id="partner-title" data-reveal className="h1 text-fg">نربح معًا صفقات أكثر في الخليج.</h1>
            <p data-reveal className="lead max-w-[560px] text-body">أنت تملك العلاقة مع العميل، ونحن نقدم منصاتنا للذكاء الاصطناعي ومهندسين محليين. نناقش الشروط التجارية بشكل خاص.</p>
            <div data-reveal className="flex flex-wrap gap-3">
              <Button href={L("/contact?intent=partner", "ar")}>قدّم طلب الشراكة</Button>
              <Button href={L("/contact?intent=partner", "ar")} variant="secondary" icon="none">اطلب حقيبة الشركاء</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x pb-16"><Figure src="/img/pg-partners.webp" alt="شريكا أعمال يتصافحان عبر طاولة اجتماعات في مكتب خليجي" /></div>

      <section aria-labelledby="who-title" className="section-y">
        <div className="container-x flex flex-col gap-16 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>من نتشارك معهم</Eyebrow></div>
            <h2 id="who-title" data-reveal className="h2 text-fg">مصمم لهؤلاء الشركاء.</h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {types.map((t, i) => (
                <li key={t} data-reveal className="group relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={typeImg[i]} alt="" fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,31,58,0.9)_100%)]" />
                  <span className="absolute inset-x-3 bottom-3 text-[15px] leading-5 font-semibold text-white transition-transform duration-500 group-hover:-translate-y-1">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <ol aria-label="كيف تصبح شريكًا" className="flex w-full flex-col border-t border-line lg:w-[520px] lg:shrink-0">
            {steps.map(([t, d], i) => (
              <li key={t} data-reveal className="flex gap-6 border-b border-line py-6 transition-colors hover:bg-surface">
                <span aria-hidden className="w-10 shrink-0 font-display text-[28px] font-bold leading-[34px] text-accent">{i + 1}</span>
                <span className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[19px] font-bold leading-6 text-fg">{t}</h3>
                  <span className="text-sm leading-[18px] text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
