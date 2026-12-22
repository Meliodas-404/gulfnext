import { MotionFX } from "@/components/MotionFX";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LangDir } from "@/components/LangDir";

/** English site shell. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <LangDir lang="en" />
      <Nav />
      <main id="main">{children}</main>
      <MotionFX />
      <Footer />
    </>
  );
}
