import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ConsentBanner } from "@/components/layout/consent-banner";
import { AdsenseLoader } from "@/components/analytics/adsense-loader";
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
        {/* Google Analytics (same property and consent defaults as orangutany.com). Browsers of the owner,
            family and test accounts carry the orangutany_internal cookie (set by orangutany.com) and are sent
            as traffic_type=internal so GA's Internal Traffic filter drops them. Page changes are
            counted by GA4's enhanced measurement (browser history events).
            The Analytics tag is loaded BY this script, after the consent defaults, never as a
            <script async> tag: React hoists those above inline scripts (Doof finding, Dec 20 2026). AdSense starts
            later, in AdsenseLoader, once React has taken over the page. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
try{var c=localStorage.getItem('orangutany_consent');if(c)gtag('consent','update',{analytics_storage:c});}catch(e){}
gtag('js',new Date());gtag('config','G-380PQVW3Q4',/(^|; )orangutany_internal=1/.test(document.cookie)?{traffic_type:'internal'}:{});
var e=document.createElement('script');e.async=true;e.src='https://www.googletagmanager.com/gtag/js?id=G-380PQVW3Q4';document.head.appendChild(e);`,
          }}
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
        <ConsentBanner />
        <GuideTracker />
        <AdsenseLoader />
      </body>
    </html>
  );
}
