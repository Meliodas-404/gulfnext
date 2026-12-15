import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { CookieBanner } from "@/components/CookieBanner";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { JsonLd } from "@/components/JsonLd";
import { orgJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-plex-arabic", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "GulfNext Digital | AI, Software, Cloud and Cybersecurity in the GCC", template: "%s | GulfNext Digital" },
  description: site.description,
  applicationName: site.name,
  keywords: ["AI company Dubai", "software development UAE", "cloud solutions Saudi Arabia", "cybersecurity GCC", "Arabic AI", "digital transformation Riyadh"],
  authors: [{ name: site.name }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  alternates: { canonical: "/", languages: { "en-AE": "/", "ar-AE": "/ar", "x-default": "/" } },
  openGraph: { type: "website", siteName: site.name, locale: "en_AE", url: "/", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#05070D" }, { media: "(prefers-color-scheme: light)", color: "#FFFFFF" }],
  width: "device-width",
  initialScale: 1,
};

// Applies the saved or system theme before paint, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('gn-theme');if(!t){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" suppressHydrationWarning
      className={`${montserrat.variable} ${inter.variable} ${plexMono.variable} ${plexArabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={orgJsonLd} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Preloader />
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
        <Cursor />
      </body>
    </html>
  );
}
