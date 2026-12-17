import type { Metadata } from "next";
import { Button, Eyebrow } from "@/components/ui";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Glow404 } from "./(site)/_components/notfound/Glow404";
import { PageFinder } from "./(site)/_components/notfound/PageFinder";

export const metadata: Metadata = { title: { absolute: "Page Not Found: Find What You Need | GulfNext Digital" }, description: "This page does not exist on the GulfNext Digital website. Search our pages for services, platforms, case studies and careers, or contact our team.", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
    <Nav />
    <main id="main">
    <section aria-labelledby="nf-title" className="relative overflow-hidden pb-24 pt-[140px] lg:min-h-[880px] lg:pt-[200px]">
      <div className="container-x relative flex flex-col-reverse gap-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-8">
          <div data-reveal><Eyebrow>Error 404</Eyebrow></div>
          <h1 id="nf-title" data-reveal className="h1 text-fg">Wrong turn.</h1>
          <p data-reveal className="lead text-body">This page does not exist. Search for the page you need, or talk to us.</p>
          <div data-reveal className="flex flex-wrap gap-3">
            <Button href="/contact" icon="right">Contact us</Button>
            <Button href="/" variant="secondary" icon="none">Back to Home</Button>
          </div>
          <div data-reveal><PageFinder /></div>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">
          <Glow404 />
        </div>
      </div>
    </section>
    </main>
    <Footer />
    </>
  );
}
