import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { featuredInsight as f } from "@/content/insights";
import { featuredInsightAr as fa } from "@/content/insights.ar";
import { Toc } from "../../../(site)/case-studies/_components/Toc";
import { ReadingProgress, ShareButtons } from "../../../(site)/insights/_components/ArticleClient";

const path = "/insights/arabic-ai-2027";
const arPath = `/ar${path}`;

export const metadata = pageMeta({
  title: "الذكاء الاصطناعي العربي في 2027: دليل لمديري التقنية في الخليج",
  description: "دليل من جلف نكست ديجيتال لمديري التقنية حول الذكاء الاصطناعي العربي في الإمارات والسعودية: ضبط اللهجات الخليجية وإقامة البيانات والنماذج الخاصة مقابل العامة ونقطة البداية.",
  path,
  image: f.image,
  locale: "ar",
  enTitle: "Arabic AI in 2027: A Guide for GCC CIOs",
});

const toc = [
  { id: "takeaways", label: "أبرز النقاط" },
  { id: "dialects", label: "لماذا تهم اللهجات" },
  { id: "residency", label: "إقامة البيانات" },
  { id: "models", label: "النماذج الخاصة مقابل العامة" },
  { id: "start", label: "من أين تبدأ" },
];

const takeaways = [
  "اللهجات الخليجية تحتاج إلى نماذج مضبوطة عليها، لا إلى الفصحى وحدها.",
  "قوانين حماية البيانات تجعل الاستضافة داخل المنطقة الخيار الآمن افتراضيًا.",
  "ابدأ بحالة استخدام واحدة عالية الحجم، ثم توسّع.",
];

const compare = [
  ["موقع البيانات", "في الخارج", "على خوادمك"],
  ["الضبط على اللهجة الخليجية", "محدود", "كامل"],
  ["التكلفة عند التوسع", "لكل طلب، ومتزايدة", "ثابتة ويمكن التنبؤ بها"],
];

const steps = ["اختر حالة استخدام عربية واحدة عالية الحجم.", "نفّذ تجربة على بنية داخل المنطقة أو بنية خاصة.", "قِس النتائج، واضبط النموذج على اللهجة، ثم توسّع."];

const related = [
  { cat: "الامتثال", title: "قانون حماية البيانات في الإمارات مقابل نظام حماية البيانات في السعودية: قائمة التحقق" },
  { cat: "الذكاء الاصطناعي", title: "البشر الرقميون في مكتب الاستقبال" },
];

/** Arabic breadcrumbs (the shared helper prefixes an English "Home"). */
const arCrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/ar"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${p}` })),
});

function SectionTitle({ n, id, children }: { n: string; id: string; children: string }) {
  return (
    <h2 id={id} data-reveal className="font-display text-[28px] leading-[36px] font-medium tracking-[-0.02em] text-fg md:text-[34px] md:leading-[42px]">
      <span className="me-3 align-middle font-mono text-base font-normal tracking-normal text-accent">{n}</span>
      {children}
    </h2>
  );
}

export default function ArticlePageAr() {
  const url = `${site.url}${arPath}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: fa.title,
          description: fa.excerpt,
          inLanguage: "ar",
          image: [`${site.url}${f.image}`],
          datePublished: f.isoDate,
          dateModified: f.isoDate,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
          mainEntityOfPage: url,
        }}
      />
      <JsonLd data={arCrumbs([["رؤى", "/ar/insights"], ["الذكاء الاصطناعي العربي في 2027", arPath]])} />

      <article aria-labelledby="article-title">
        <header className="container-x flex flex-col items-center gap-7 pt-[140px] pb-14 lg:pt-[170px]">
          <nav aria-label="مسار التنقل" data-reveal>
            <ol className="flex items-center gap-3 text-sm">
              <li><Link href="/ar/insights" className="text-muted transition-colors hover:text-accent">رؤى</Link></li>
              <li aria-hidden className="text-base text-subtle">/</li>
              <li aria-current="page" className="font-mono text-[11px] tracking-[0.14em] text-accent">الذكاء الاصطناعي · دليل</li>
            </ol>
          </nav>
          <h1 id="article-title" data-reveal className="h2 max-w-[960px] text-center text-fg">{fa.title}</h1>
          <div data-reveal className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-sm">
            <span aria-hidden className="size-10 shrink-0 rounded-full border border-line-strong bg-surface-2" />
            <span className="text-fg">{fa.author}</span>
            <span className="text-subtle"><time dateTime={f.isoDate}>{fa.date}</time> · {f.minutes} دقيقة قراءة</span>
          </div>
          <div data-reveal className="relative mt-5 h-[260px] w-full overflow-hidden rounded-sm border border-line md:h-[400px] lg:h-[520px]">
            <Image src={f.image} alt={fa.imageAlt} fill priority sizes="(min-width: 1440px) 1288px, 100vw" className="object-cover object-[50%_40%]" />
          </div>
        </header>

        <ReadingProgress>
          <div className="container-x flex gap-12 pt-10 pb-24 lg:pb-40">
            <aside className="hidden w-[200px] shrink-0 lg:block">
              <Toc items={toc} title="المحتويات">
                <ShareButtons path={arPath} title={fa.title} />
              </Toc>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col gap-7 xl:max-w-[720px]">
              <section id="takeaways" aria-label="أبرز النقاط" data-reveal className="flex scroll-mt-32 flex-col gap-3.5 rounded-sm border-s-2 border-primary bg-surface p-6 md:p-7">
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">أبرز النقاط</span>
                <ul className="flex flex-col gap-3.5">
                  {takeaways.map((t) => (
                    <li key={t} className="text-[17px] leading-[26px] text-fg">‹ {t}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="dialects" className="flex scroll-mt-32 flex-col gap-7 pt-9">
                <SectionTitle n="01" id="dialects">لماذا تهم اللهجات</SectionTitle>
                <p data-reveal className="text-[17px] leading-[30px] text-body md:text-[19px] md:leading-8">
                  يتحدث العملاء في دبي والرياض والكويت بطرق مختلفة. والنموذج المدرّب على العربية الفصحى وحدها يخطئ في فهم المقصد ويبدو كلامه غير طبيعي. أما ضبطه على الكلام المحلي فيسد هذه الفجوة.
                </p>
                <blockquote data-reveal className="border-s-2 border-primary py-3 ps-7 font-display text-[22px] leading-[32px] font-semibold text-accent md:text-[28px] md:leading-10">
                  «إذا لم يتحدث ذكاؤك الاصطناعي باللهجة الخليجية، فسيلاحظ عملاؤك ذلك من الجملة الأولى.»
                </blockquote>
                <figure data-reveal className="flex flex-col gap-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-sand-100">
                    <Image src="/img/article-dialects.webp" alt="موظف خليجي في مركز اتصال يساعد متصلًا وأمامه واجهة محادثة عربية على الشاشة" fill sizes="(min-width:1280px) 720px, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="text-sm text-muted">مراكز الاتصال هي أول من يكشف فجوات اللهجات: ينتقل المتصلون بين الخليجية والشامية والإنجليزية في المحادثة الواحدة.</figcaption>
                </figure>
              </section>

              <section aria-labelledby="residency" className="flex scroll-mt-32 flex-col gap-7 pt-9">
                <SectionTitle n="02" id="residency">إقامة البيانات</SectionTitle>
                <p data-reveal className="text-[17px] leading-[30px] text-body md:text-[19px] md:leading-8">
                  تقيّد قوانين حماية البيانات الشخصية في الإمارات والسعودية الوجهات التي يمكن أن تنتقل إليها البيانات الشخصية. والذكاء الاصطناعي الخاص أو المستضاف داخل المنطقة يلغي مسألة النقل عبر الحدود تمامًا.
                </p>
                <figure data-reveal className="flex flex-col gap-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-sand-100">
                    <Image src="/img/article-residency.webp" alt="صفوف من خزائن الخوادم في مركز بيانات في الإمارات" fill sizes="(min-width:1280px) 720px, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="text-sm text-muted">استضافة النماذج في منطقة سحابية بالإمارات أو السعودية، أو على خوادمك الخاصة، تُبقي البيانات الشخصية داخل الدولة.</figcaption>
                </figure>

                <div data-reveal className="flex flex-col gap-6 rounded-sm border border-line-strong p-7 sm:flex-row sm:gap-8">
                  <div className="flex flex-1 flex-col gap-1.5">
                    <span data-count="68" data-suffix="%" className="font-display text-5xl leading-[58px] font-bold text-accent">68%</span>
                    <span className="text-sm text-muted">من قادة الخليج يشترطون بقاء البيانات داخل المنطقة</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 border-t border-line pt-6 sm:border-t-0 sm:border-s sm:pt-0 sm:ps-8">
                    <span data-count="3" data-suffix="x" className="font-display text-5xl leading-[58px] font-bold text-fg">3x</span>
                    <span className="text-sm text-muted">دقة أعلى في فهم المقصد مع الضبط على اللهجة</span>
                  </div>
                </div>
              </section>

              <aside data-reveal aria-label="اقتباس" className="flex flex-col gap-4 rounded-sm bg-navy-900 p-7 text-white md:p-9">
                <span aria-hidden className="font-display text-5xl leading-none text-[#C8963E]">«</span>
                <p className="font-display text-[22px] leading-8 font-medium md:text-[26px] md:leading-9">أكثر مكان آمن لبيانات العملاء العرب هو البلد الذي جاءت منه. صمّم لذلك أولًا، ثم اختر النموذج.</p>
                <span className="font-mono text-xs tracking-[0.14em] text-white/70 uppercase">{fa.author}</span>
              </aside>

              <section aria-labelledby="models" className="flex scroll-mt-32 flex-col gap-6 border-t border-line pt-9">
                <SectionTitle n="03" id="models">النماذج الخاصة مقابل العامة</SectionTitle>
                <div data-reveal className="relative overflow-x-auto rounded-sm border border-line-strong">
                  <table className="w-full min-w-[480px] border-collapse text-start text-[15px] leading-[18px]">
                    <caption className="sr-only">مقارنة بين نماذج الذكاء الاصطناعي العامة والخاصة</caption>
                    <thead className="bg-surface">
                      <tr className="border-b border-line-strong font-mono text-[11px] tracking-[0.12em]">
                        <th scope="col" className="w-[37%] px-5 py-3.5 text-start font-normal text-subtle">العامل</th>
                        <th scope="col" className="px-5 py-3.5 text-start font-normal text-subtle">عام</th>
                        <th scope="col" className="px-5 py-3.5 text-start font-normal text-accent">خاص</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compare.map(([k, pub, priv]) => (
                        <tr key={k} className="border-b border-line transition-colors last:border-b-0 hover:bg-surface">
                          <th scope="row" className="px-5 py-4 text-start font-normal text-fg">{k}</th>
                          <td className="px-5 py-4 text-muted">{pub}</td>
                          <td className="px-5 py-4 text-accent">{priv}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section aria-labelledby="start" className="flex scroll-mt-32 flex-col gap-5 border-t border-line pt-9">
                <SectionTitle n="04" id="start">من أين تبدأ</SectionTitle>
                <figure data-reveal className="flex flex-col gap-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-sand-100">
                    <Image src="/img/article-pilot.webp" alt="فريق خليجي يختبر مساعدًا عربيًا بالذكاء الاصطناعي على حاسوب محمول في مكتب بالرياض" fill sizes="(min-width:1280px) 720px, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="text-sm text-muted">تجربة مركّزة على حالة استخدام واحدة عالية الحجم تُظهر النتائج خلال أسابيع وتبني الحجة للتوسع.</figcaption>
                </figure>

                <ol className="flex flex-col gap-5">
                  {steps.map((s, i) => (
                    <li key={s} data-reveal className="flex items-center gap-4 rounded-sm bg-surface px-5 py-[18px]">
                      <span className="w-7 shrink-0 font-display text-[22px] leading-7 font-bold text-accent">{i + 1}</span>
                      <span className="text-base text-fg">{s}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <blockquote data-reveal className="border-s-2 border-primary py-3 ps-7 font-display text-[22px] leading-[32px] font-semibold text-accent md:text-[26px] md:leading-9">
                «ابدأ صغيرًا، بالعربية، داخل الخليج. ثم وسّع ما ينجح.»
              </blockquote>

              <div className="lg:hidden">
                <ShareButtons path={arPath} title={fa.title} />
              </div>

              <div data-reveal className="mt-6 flex flex-col gap-5 rounded-sm border border-line p-6 transition-colors hover:border-primary sm:flex-row sm:items-center">
                <span aria-hidden className="size-14 shrink-0 rounded-full border border-line-strong bg-surface-2" />
                <div className="flex flex-1 flex-col gap-1">
                  <span className="font-display text-[17px] leading-[22px] font-bold text-fg">{fa.author}</span>
                  <span className="text-sm text-muted">دبي والرياض</span>
                </div>
                <Link href="/ar/contact" className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent">
                  تحدث إلى فريقنا <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                </Link>
              </div>
            </div>

            <aside aria-labelledby="read-next" className="hidden w-[260px] shrink-0 flex-col gap-4 xl:flex">
              <h2 id="read-next" className="font-mono text-[11px] font-normal tracking-[0.14em] text-subtle">اقرأ أيضًا</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.title} className="border-t border-line">
                    <div className="flex flex-col gap-2 py-5">
                      <span className="font-mono text-[11px] text-accent">{r.cat} · قريبًا</span>
                      <span className="font-display text-[17px] leading-6 font-bold text-fg">{r.title}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/ar/contact" className="group flex flex-col gap-3.5 rounded-sm bg-primary-strong p-6 transition-[filter] hover:brightness-110">
                <span className="font-display text-[19px] leading-[26px] font-bold text-white">خطط لإطلاق الذكاء الاصطناعي العربي.</span>
                <span className="text-sm font-semibold text-white">
                  احجز مكالمة لمدة 30 دقيقة <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>
                </span>
              </Link>
            </aside>
          </div>
        </ReadingProgress>
      </article>
    </>
  );
}
