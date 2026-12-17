import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LangDir } from "@/components/LangDir";

/** Arabic site shell: right to left, Arabic type, same structure as the English site. */
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className="font-arabic">
      <a href="#main" className="skip-link">انتقل إلى المحتوى</a>
      <LangDir lang="ar" />
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
