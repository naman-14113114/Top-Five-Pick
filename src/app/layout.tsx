import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import { BRAND_MARK, BRAND_PREVIEW, SITE_NAME, SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Top Five Pick",
    default: "Top Five Pick | Product Comparisons & Buying Guides UK",
  },
  description:
    "UK-focused product comparisons and buying guides for kitchen thermometers, water flossers and massage guns. Research methods and commercial relationships are disclosed.",
  alternates: { canonical: SITE_URL },
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, locale: "en_GB", type: "website", images: [BRAND_PREVIEW] },
  twitter: { card: "summary_large_image", images: [BRAND_PREVIEW] },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: BRAND_MARK, type: "image/svg+xml", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className="scroll-smooth">
      <body className={`min-h-screen flex flex-col bg-[#f7f9fb] text-slate-900 antialiased font-sans ${rubik.className}`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
