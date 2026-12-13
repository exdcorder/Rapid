import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Gochi_Hand, Lilita_One } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import SvgSprite from "@/components/SvgSprite";
import Header from "@/components/Header";
import Announce from "@/components/Announce";
import Footer from "@/components/Footer";
import CartProvider from "@/components/order/CartProvider";
import { fillText, site } from "@/lib/data";

// Fonts are downloaded at build time and served from this site (no Google Fonts request)
const lilita = Lilita_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-lilita" });
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-bebas" });
const gochi = Gochi_Hand({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-gochi" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: fillText(site.seo.pages.home.description),
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/assets/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/assets/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${lilita.variable} ${bebas.variable} ${gochi.variable}`}>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads.
          This only ignores attribute differences on <body> itself, not on anything inside it. */}
      <body suppressHydrationWarning>
        <SvgSprite />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="top">
            <Announce />
            <div id="content">{children}</div>
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
