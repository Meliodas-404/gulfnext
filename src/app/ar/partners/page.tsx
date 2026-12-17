import clsx from "clsx";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/seo";
import { Button, Eyebrow } from "@/components/ui";
import { L } from "@/lib/i18n";

export const metadata = pageMeta({
  title: "برنامج الشركاء لموزعي الخليج",
  description: "انضم إلى برنامج شركاء جلف نكست ديجيتال. أعد بيع جويا وبزنس برين وبيتو أو أحِل عملاءها في أنحاء الخليج، بهوامش حسب المستوى ومهندسين محليين إلى جانبك.",
  path: "/partners",
  locale: "ar",
  enTitle: "Partner Programme for GCC Resellers",
});

const stats = [
  { label: "هامش إعادة بيع المنصات¹", value: "حتى 30%", accent: true },
  { label: "عمولة الإحالة لكل صفقة موقعة", value: "10%", count: 10, suffix: "%" },
  { label: "استجابة مدير الشركاء", value: "24 ساعة" },
];

const tiers = [
  { name: "الإحالة", sub: "عرّف بنا" },
  { name: "إعادة البيع", sub: "بِع وادعم" },
  { name: "الشراكة الاستراتيجية", sub: "نبني معًا" },
];

type Cell = string | boolean;
const rows: [string, Cell, Cell, Cell][] = [
  ["تقاسم الإيرادات", "عمولة 10%", "هامش حتى 30%¹", "أرباح وخسائر مشتركة²"],
  ["حقيبة المبيعات والعروض", true, true, true],
  ["مدير شركاء مخصص", false, true, true],
  ["تدريب تقني واعتماد", false, true, true],
  ["مناقصات مشتركة وإطلاقات بعلامة مشتركة", false, false, true],
];

const types = ["مكاملو الأنظمة", "موزعو تقنية المعلومات", "شركات الاستشارات الإدارية", "موردو السحابة والأجهزة", "مشغلو الاتصالات", "مكاملو الأكشاك والأنظمة السمعية والبصرية"];

const steps = [
  ["قدّم طلبك", "نموذج يستغرق خمس دقائق."],
  ["تعرّف على مدير الشركاء", "خلال 24 ساعة."],
  ["احصل على التدريب", "تأهيل في المبيعات والجوانب التقنية."],
  ["أغلق صفقتك الأولى", "وفريقنا إلى جانبك."],
];

function CellView({ v, strong }: { v: Cell; strong?: boolean }) {
  if (v === true) return <><span aria-hidden className="text-accent">✓</span><span className="sr-only">مشمول</span></>;
  if (v === false) return <><span aria-hidden className="text-subtle">·</span><span className="sr-only">غير مشمول</span></>;
  return <span className={strong ? "font-semibold text-accent" : "text-muted"}>{v}</span>;
}

export default function PartnersPageAr() {
  return (
    <>
      <section aria-labelledby="partner-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_20%_30%,var(--navy)_0%,var(--bg)_70%)] pb-24 pt-[140px] lg:pt-[170px]">
        <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>برنامج الشركاء</Eyebrow></div>
            <h1 id="partner-title" data-reveal className="h1 text-fg">نربح معًا صفقات أكثر في الخليج.</h1>
            <p data-reveal className="lead max-w-[560px] text-body">أنت تملك العلاقة مع العميل، ونحن نقدم منصات ذكاء اصطناعي مثبتة ومهندسين محليين.</p>
            <div data-reveal className="flex flex-wrap gap-3">
              <Button href={L("/contact?intent=partner", "ar")}>قدّم طلب الشراكة</Button>
              <Button href={L("/contact?intent=partner", "ar")} variant="secondary" icon="none">اطلب حقيبة الشركاء</Button>
            </div>
          </div>
          <dl className="flex w-full flex-col border-t border-line lg:w-[420px] lg:shrink-0">
            {stats.map((s) => (
              <div key={s.label} data-reveal className="flex items-baseline justify-between gap-4 border-b border-line py-5">
                <dt className="text-sm leading-[18px] text-muted">{s.label}</dt>
                <dd className={clsx("font-display text-[32px] font-bold leading-10", s.accent ? "text-accent" : "text-fg")}
                  {...(s.count ? { "data-count": s.count, "data-suffix": s.suffix } : {})}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="container-x pb-16"><Figure src="/img/pg-partners.webp" alt="شريكا أعمال يتصافحان عبر طاولة اجتماعات في مكتب خليجي" /></div>

      <section aria-labelledby="tiers-title" className="section-y border-y border-line bg-surface">
        <div className="container-x flex flex-col gap-12">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>مستويات الشراكة</Eyebrow>
            <h2 id="tiers-title" className="h2 text-fg">اختر مستواك.</h2>
          </div>
          <div data-reveal className="relative w-full max-w-full min-w-0 overflow-x-auto rounded-sm border border-line-strong bg-bg" tabIndex={0} role="region" aria-labelledby="tiers-title">
            <table className="w-full min-w-[720px] border-collapse text-start">
              <caption className="sr-only">مقارنة مزايا مستويات الشراكة</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="w-[30%] px-7 py-6 text-start align-middle text-[13px] font-normal text-subtle">الميزة</th>
                  {tiers.map((t, i) => (
                    <th key={t.name} scope="col" className="px-2 py-3 text-start align-middle font-normal">
                      <span className={clsx("flex flex-col gap-1 rounded-sm px-4 py-3", i === 2 && "bg-primary-strong")}>
                        <span className={clsx("font-display text-xl font-bold leading-6", i === 2 ? "text-white" : "text-fg")}>{t.name}</span>
                        <span className={clsx("text-[13px] leading-4", i === 2 ? "text-[#F1EBDD]" : "text-muted")}>{t.sub}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, ...cells], r) => (
                  <tr key={label} className={clsx("transition-colors hover:bg-surface", r < rows.length - 1 && "border-b border-line")}>
                    <th scope="row" className="px-7 py-[18px] text-start text-[15px] font-normal leading-[18px] text-fg">{label}</th>
                    {cells.map((c, i) => (
                      <td key={i} className={clsx("px-6 py-[18px] text-[15px] leading-[18px]", i === 2 && "bg-primary/[0.06]")}>
                        <CellView v={c} strong={i === 2} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol aria-label="ملاحظات" className="flex flex-col gap-1.5 text-[13px] leading-5 text-muted">
            <li>¹ تعتمد الهوامش على المنصة وحجم الصفقة ومستوى الشريك، وتُؤكد في اتفاقية الشراكة.</li>
            <li>² الأرباح والخسائر المشتركة: في المشاريع الاستراتيجية المتفق عليها، نتقاسم مع الشريك إيرادات المشروع وتكاليفه وفق الشروط المحددة في اتفاقية الشراكة.</li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="who-title" className="section-y">
        <div className="container-x flex flex-col gap-16 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-7">
            <div data-reveal><Eyebrow>من نتشارك معهم</Eyebrow></div>
            <h2 id="who-title" data-reveal className="h2 text-fg">مصمم لهؤلاء الشركاء.</h2>
            <ul data-reveal className="flex flex-wrap gap-2.5">
              {types.map((t) => (
                <li key={t} className="rounded-sm border border-line-strong px-[18px] py-3 text-[15px] leading-[18px] text-fg transition-colors hover:border-primary hover:text-accent">{t}</li>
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
