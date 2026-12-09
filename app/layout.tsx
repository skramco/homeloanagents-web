import type { Metadata } from "next";
import Script from "next/script";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { fraunces, interTight, jetbrainsMono } from "@/lib/fonts";
import { JsonLd } from "@/components/JsonLd";
import { GA_MEASUREMENT_ID, TAGLINE } from "@/lib/constants";
import { DEFAULT_OG_IMAGE, organizationJsonLd, SITE_NAME, SITE_URL, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HomeLoanAgents",
    template: "%s · HomeLoanAgents",
  },
  description:
    "HomeLoanAgents is a licensed mortgage lender and a DBA of United Fidelity Funding Corp., NMLS #34381. Buy or refinance with AI agents that organize your file and human mortgage professionals and underwriters who review and decide.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: SITE_NAME,
    description: TAGLINE,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="site-shell">
          <MarketingHeader />
          <main className="site-main" id="main">
            {children}
          </main>
          <MarketingFooter />
        </div>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </body>
    </html>
  );
}