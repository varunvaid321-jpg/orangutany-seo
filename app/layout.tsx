import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { GuideTracker } from "@/components/analytics/guide-tracker";
import { websiteSchema } from "@/lib/schema";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: {
    default: "Orangutany Mushroom ID Guide — Real Mushroom Knowledge for Real Foragers",
    template: "%s | Orangutany Mushroom ID",
  },
  description:
    "We love mushrooms as much as you do. 100+ species with real photos, safety data, look-alikes, distribution maps, and honest foraging guides. Precision-engineered in Canada.",
  metadataBase: new URL("https://guide.orangutany.com"),
  alternates: {},
  keywords: [
    "mushroom identification",
    "mushroom ID app",
    "identify mushroom from photo",
    "mushroom foraging guide",
    "poisonous mushroom identification",
    "edible mushroom guide",
    "mycology",
    "wild mushroom safety",
    "orangutany",
    "orangutany mushroom",
    "orangutany mushroom ID",
    "orangutany mushroom app",
    "orangutany mushroom identifier",
    "orangutany mushroom scanner",
    "orangutany foraging",
    "orangutany mushroom guide",
  ],
  openGraph: {
    siteName: "Orangutany",
    type: "website",
    locale: "en_CA",
    description:
      "We love mushrooms as much as you do. 100+ species with real photos, safety data, look-alikes, and honest foraging guides. Precision-engineered in Canada.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5592460485592025"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <GuideTracker />
      </body>
    </html>
  );
}
