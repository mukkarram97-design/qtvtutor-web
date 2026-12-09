import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import UstadhAgent from "@/components/agent/UstadhAgent";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qtvtutor.com"),
  title: { default: "Learn Quran Online with QTV Tutor | One-to-one classes for all ages", template: "%s | QTV Tutor" },
  description: "One-to-one live Quran, Tajweed, Hifz, Arabic and Islamic studies classes with certified male and female tutors. Free trial. Teaching online since 2012.",
  openGraph: { siteName: "QTV Tutor", type: "website" },
  appleWebApp: { title: "QTV Tutor" },
};

export const viewport: Viewport = { themeColor: "#035031" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Before first paint: mark JS as available so [data-reveal] content starts hidden and GSAP reveals it (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Clash Display (Fontshare, free licence, font-display: swap). Space Grotesk is the local fallback.
            The 600 weight is used by every heading, so it is preloaded. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="https://cdn.fontshare.com/wf/FPDAZ2S6SW4QMSRIIKNNGTPM6VIXYMKO/5HNPQ453FRLIQWV2FNOBUU3FKTDZQVSG/Z3MGHFHX6DCTLQ55LJYRJ5MDCZPMFZU6.woff2" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap" />
      </head>
      <body>
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <UstadhAgent />
        </SmoothScroll>
      </body>
    </html>
  );
}
