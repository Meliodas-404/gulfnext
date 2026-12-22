import { MotionFX } from "@/components/MotionFX";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LangDir } from "@/components/LangDir";
import { IBM_Plex_Sans_Arabic } from "next/font/google";

// Preloaded on Arabic pages only, so English pages never download it up front.
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-plex-arabic", display: "swap" });

/** Arabic site shell: right to left, Arabic type, same structure as the English site. */
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className={`${plexArabic.variable} font-arabic`}>
      <a href="#main" className="skip-link">انتقل إلى المحتوى</a>
      <LangDir lang="ar" />
      <Nav />
      <main id="main">{children}</main>
      <MotionFX />
      <Footer />
    </div>
  );
}
