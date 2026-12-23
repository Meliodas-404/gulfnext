import { LoadCurtain } from "@/components/LoadCurtain";
import type { Metadata, Viewport } from "next";
import { Outfit, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { CookieBanner } from "@/components/CookieBanner";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { indexable, orgJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

// Outfit is the brand typeface for headings and text (variable: every weight in one file).
// The automatic Arial fallback also covers Arabic letters and would win over Plex Arabic; globals.css has a Latin only one.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", adjustFontFallback: false });
// Arabic font: defined here so every element can use it; preloaded only by the Arabic layout.
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-plex-arabic", display: "swap", preload: false });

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
  themeColor: [{ color: "#0C1B29" }],
  width: "device-width",
  initialScale: 1,
};


// Applies the saved theme before paint (light by default), so there is no flash.
// Also sets lang/dir for Arabic pages before paint, so right-to-left never flashes.
const themeScript = `(function(){var d=document.documentElement;try{d.dataset.theme=localStorage.getItem('gn-theme')||'light'}catch(e){d.dataset.theme='light'}if(/^\\/ar(\\/|$)/.test(location.pathname)){d.lang='ar';d.dir='rtl'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning
      className={`${outfit.variable} ${plexArabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={orgJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </head>
      <body>
        <SmoothScroll />
        <LoadCurtain />
        {children}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
