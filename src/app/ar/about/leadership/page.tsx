import { pageMeta } from "@/lib/seo";
import { Figure } from "@/components/Figure";
import { site, socials } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui";
import { LeaderCard } from "@/components/LeaderCard";
import { leaders, leaderHeading, leaderLocation } from "@/content/leaders";

export const metadata = pageMeta({
  title: "القيادة: الفريق وراء جلف نكست",
  description: "تعرّف على الفريق القيادي في جلف نكست ديجيتال، شركة التقنية الخليجية التي تصمم وتبني وتشغّل حلول الذكاء الاصطناعي والبرمجيات والسحابة والأمن بالعربية أولًا.",
  path: "/about/leadership",
  locale: "ar",
  enTitle: "Leadership: The People Behind GulfNext",
});

const values = [
  { t: "العربية أولًا", d: "كل منتج يعمل بالعربية قبل إطلاقه." },
  { t: "البيانات تبقى في الخليج", d: "استضافة في الإمارات أو السعودية افتراضيًا." },
  { t: "نشغّل ما نبنيه", d: "نبقى مسؤولين بعد الإطلاق." },
  { t: "نتائج قابلة للقياس", d: "أرقام واضحة وتقارير صريحة." },
];

// Person JSON-LD only for leaders whose name has been supplied.
const personLd = leaders.filter((l) => l.name).map((l) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: leaderHeading(l, "ar"),
  inLanguage: "ar",
  ...(l.ar?.title ?? l.title ? { jobTitle: l.ar?.title ?? l.title } : {}),
  ...(l.photo ? { image: `${site.url}${l.photo}` } : {}),
  ...(leaderLocation(l, "ar") ? { workLocation: { "@type": "Place", name: leaderLocation(l, "ar") } } : {}),
  ...(l.linkedin ? { sameAs: [l.linkedin] } : {}),
  worksFor: { "@type": "Organization", name: site.name, url: `${site.url}/ar`, sameAs: socials.map((s) => s.href) },
}));

const crumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  inLanguage: "ar",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${site.url}/ar` },
    { "@type": "ListItem", position: 2, name: "من نحن", item: `${site.url}/ar/about` },
    { "@type": "ListItem", position: 3, name: "القيادة", item: `${site.url}/ar/about/leadership` },
  ],
};

export default function LeadershipPageAr() {
  return (
    <>
      <JsonLd data={crumbLd} />
      {personLd.map((p, i) => <JsonLd key={i} data={p} />)}

      <section aria-labelledby="leadership-title" className="bg-navy-900 pt-[150px] pb-20 text-white lg:pt-[190px] lg:pb-28">
        <div className="container-x flex flex-col gap-6">
          <span data-reveal className="font-mono text-xs text-[#2FB7AE]">فريقنا القيادي</span>
          <h1 id="leadership-title" data-reveal className="h1 max-w-[900px] text-white">الفريق وراء جلف نكست</h1>
          <p data-reveal className="max-w-[620px] text-lg leading-[30px] text-white/80">فريق قيادي صغير مسؤول عن كل نظام نصممه ونبنيه ونشغّله لعملائنا.</p>
        </div>
      </section>

      <section aria-label="الفريق القيادي" className="container-x section-y">
        <ul className="grid gap-6 lg:grid-cols-2">
          {leaders.map((l) => <li key={l.id} data-reveal><LeaderCard l={l} locale="ar" /></li>)}
        </ul>
      </section>

      <section aria-labelledby="principles-title" className="bg-sand-100">
        <div className="container-x section-y flex flex-col gap-10">
          <h2 id="principles-title" className="h2 text-fg">كيف نقود.</h2>
          <Figure src="/img/pg-leadership.webp" alt="قاعة اجتماعات تنفيذية تطل على أفق الرياض عند الغسق" ratio="aspect-[16/6]" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.t} data-reveal className="flex flex-col gap-2 border-t border-line-strong pt-5">
                <h3 className="font-display text-xl font-semibold text-fg">{v.t}</h3>
                <p className="text-[15px] leading-6 text-muted">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="build-title" className="bg-navy-900 text-white">
        <div className="container-x section-y flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="build-title" className="h2 max-w-[640px] text-white">هل تريد أن تبني معنا؟</h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/ar/careers">استكشف الوظائف</Button>
            <Button href="/ar/contact" variant="ghost" icon="none">تحدث إلينا</Button>
          </div>
        </div>
      </section>
    </>
  );
}
