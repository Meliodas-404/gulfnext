import { HeroVideo } from "@/components/HeroVideo";
import { HeroImage } from "@/components/HeroImage";
import { Button } from "@/components/ui";


/** Arabic home hero (Round 2 brief): navy band, no generated artwork, no coordinate tags. */
export function HeroAr() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy-900 text-white">
      {/* Dubai skyline. Priority load: it is the LCP image. */}
      <HeroImage name="home-hero-skyline" position="52% 22%" />
      <HeroVideo name="home-hero" position="52% 22%" />
      {/* Glass blend instead of a flat tint: the photo stays crisp across the sky and tower, and turns into
          frosted glass where the text sits. One masked backdrop blur layer, no extra images. */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_31_58/0.18)_0%,transparent_35%,rgb(11_31_58/0.22)_100%)]" />
      <div aria-hidden className="hero-glass absolute inset-0 bg-[rgb(11_31_58/0.22)] backdrop-blur-[10px] backdrop-saturate-[1.3] [mask-image:linear-gradient(to_top_left,#000_18%,rgb(0_0_0/0.7)_34%,transparent_60%)] max-md:[mask-image:linear-gradient(to_top,#000_32%,transparent_68%)]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top_left,rgb(255_255_255/0.07)_0%,transparent_55%)] mix-blend-overlay" />
      <div className="container-x relative flex min-h-[100svh] flex-col justify-end gap-10 pt-40 pb-10 md:pb-12">
        <h1 id="hero-title" className="max-w-[920px] font-display text-[clamp(34px,4.6vw,60px)] leading-[1.25] font-semibold text-white [text-shadow:0_2px_24px_rgb(11_31_58/0.45)]">
          <span className="block overflow-hidden pb-[0.1em]">
            <span className="hero-line block">
              الذكاء الاصطناعي والبرمجيات والسحابة والأمن لمؤسسات الخليج.
            </span>
          </span>
        </h1>
        <div className="flex max-w-[560px] flex-col gap-7">
          <p className="text-[18px] leading-[32px] text-white/90 [text-shadow:0_1px_12px_rgb(11_31_58/0.6)]">
            العربية أولًا، وبياناتك تبقى في الخليج. نصمم ونبني ونشغّل من دبي والرياض.
          </p>
          <div className="hero-rest flex flex-wrap gap-3">
            <Button href="/ar/contact">تحدث إلينا</Button>
            <Button href="/ar/services" variant="ghost" icon="none">خدماتنا</Button>
          </div>
        </div>
        <dl className="hero-rest flex flex-wrap gap-x-10 gap-y-3 border-t border-white/20 pt-6 text-white">
          <div className="flex items-baseline gap-2.5"><dt className="sr-only">الممارسات</dt><dd className="font-display text-[28px] leading-none font-semibold">5</dd><dd className="text-[15px] text-white/80">ممارسات، وشريك واحد</dd></div>
          <div className="flex items-baseline gap-2.5"><dt className="sr-only">المنصات</dt><dd className="font-display text-[28px] leading-none font-semibold">3</dd><dd className="text-[15px] text-white/80">منصات ذكاء اصطناعي خاصة بنا</dd></div>
        </dl>
      </div>
    </section>
  );
}
