import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { CookieBanner } from "@/components/CookieBanner";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { indexable, orgJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-plex-arabic", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "AI, Software, Cloud and Security for GCC | GulfNext Digital", template: "%s | GulfNext Digital" },
  description: site.description,
  applicationName: site.name,
  keywords: ["AI company Dubai", "software development UAE", "cloud solutions Saudi Arabia", "cybersecurity GCC", "Arabic AI", "digital transformation Riyadh"],
  authors: [{ name: site.name }],
  robots: indexable ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } } : { index: false, follow: true },
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_AE", url: "/", images: [{ url: "/og", width: 1200, height: 630, alt: "GulfNext Digital: Engineering what's next" }] },
  twitter: { card: "summary_large_image", images: ["/og"] },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [{ color: "#0B1F3A" }],
  width: "device-width",
  initialScale: 1,
};


// Applies the saved theme before paint (light by default), so there is no flash.
const themeScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('gn-theme')||'light'}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning
      className={`${inter.variable} ${plexMono.variable} ${plexArabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={orgJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Preloader />
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
