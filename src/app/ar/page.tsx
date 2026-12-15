import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { site } from "@/lib/site";
import { Rosette } from "@/components/brand";

export const metadata: Metadata = {
  title: "جلف نكست ديجيتال | نهندس ما هو قادم",
  description: "الذكاء الاصطناعي والبرمجيات والسحابة والأمن السيبراني لمؤسسات الخليج. من دبي والرياض.",
  alternates: { canonical: "/ar", languages: { "en-AE": "/", "ar-AE": "/ar", "x-default": "/" } },
  openGraph: { title: "جلف نكست ديجيتال", description: "نهندس ما هو قادم", url: "/ar", siteName: site.name, locale: "ar_AE", type: "website" },
};

export default function ArabicPage() {
  return (
    <div lang="ar" dir="rtl" className="font-arabic">
      <section aria-labelledby="ar-title" className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_20%_30%,var(--navy)_0%,var(--bg)_70%)] pb-24 pt-[160px] lg:min-h-[100svh] lg:pb-40 lg:pt-[220px]">
        <Rosette className="absolute -left-24 top-24 size-[360px] opacity-[0.09] lg:size-[560px]" />
        <div className="container-x relative flex flex-col items-start gap-8">
          <span data-reveal className="font-arabic text-sm tracking-normal text-accent">[ جلف نكست ديجيتال ]</span>
          <h1 id="ar-title" data-reveal className="font-arabic text-[clamp(48px,7vw,104px)] font-medium leading-[1.15] text-fg">نهندس ما هو قادم</h1>
          <p data-reveal className="max-w-[640px] text-[clamp(18px,1.5vw,21px)] leading-[1.8] text-body">
            ذكاء اصطناعي وبرمجيات وسحابة وأمن سيبراني لمؤسسات الخليج، من دبي والرياض.
          </p>
          <div data-reveal className="flex flex-wrap gap-3">
            <Link href="/contact" className="group inline-flex items-center gap-2 rounded-sm bg-primary px-[26px] py-4 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-strong hover:text-white">
              تواصل معنا <ArrowUpLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/" lang="en" dir="ltr" className="inline-flex items-center rounded-sm border border-line-strong px-[26px] py-4 font-sans text-[15px] font-semibold text-fg transition-colors hover:border-primary hover:text-accent">
              English site
            </Link>
          </div>
          <p data-reveal className="mt-8 border-t border-line pt-6 text-sm leading-7 text-muted">
            الموقع العربي الكامل قادم قريبًا. حتى ذلك الحين، يسعدنا الرد عليك بالعربية.
          </p>
        </div>
      </section>
    </div>
  );
}
