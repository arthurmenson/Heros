import type { Metadata } from "next";
import "./globals.css";
import { Rethink_Sans, Fraunces } from "next/font/google";
import localFont from "next/font/local";
import { BASE_URL, Token } from "@/var/cms";
import type { GlobalProps } from "@/types";
import Header from "@/components/system/Header";
import Footer from "@/components/system/Footer";
import ConditionalWrapper from "@/components/system/ConditionalWrapper";
import {
  generateMetadata as generateSEOMetadata,
  generateOrganizationStructuredData,
  StructuredData,
} from "@/lib/seo";
import { GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";

const basic = Rethink_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-basic",
});

// Display face used by /weight-loss-v5 and future v3-aligned pages.
// Variable font with optical sizing — set axes via CSS font-variation-settings.
const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: "variable",
  axes: ["SOFT", "WONK", "opsz"],
});

const heading = localFont({
  src: [
    {
      path: "../../public/fonts/recoleta/Recoleta Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/recoleta/Recoleta Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/recoleta/Recoleta SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = generateSEOMetadata({
  title: "Fix the skin Personalized. Powerful.",
  description: "All science. No shame. All HEROS.",
  keywords: [
    "personalized healthcare",
    "medical treatments",
    "skincare",
    "health solutions",
    "HEROS",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://heros.com",
  type: "website",
});

async function getGlobalData() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const globalRes = await fetch(`${BASE_URL}/api/global`, {
    method: "GET",
    headers,
    cache: "force-cache", // Enable static generation (prerendering)
    next: { revalidate: 3600 }, // Revalidate every hour (ISR)
  });

  const { data: globalData }: GlobalProps = await globalRes.json();

  return globalData;
}

// Force static generation for the layout
export const dynamic = "force-static";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const global = await getGlobalData();
  const organizationStructuredData = generateOrganizationStructuredData();

  return (
    <html lang="en" className={`${basic.variable} ${heading.variable} ${display.variable}`}>
      <head>
        <link rel="icon" href="/icon.png" sizes="any" />
        <StructuredData data={organizationStructuredData} />
      </head>
      {/* Include the GTM component in the head or body */}
      <GoogleTagManager gtmId="GTM-KLCMBDG5" />
      <body className="antialiased">
        <ConditionalWrapper
          header={<Header header={global.header} />}
          footer={<Footer footer={global.footer} />}
        >
          {children}
        </ConditionalWrapper>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          strategy="afterInteractive"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6a04f515f7ab4185fd8398f4"
          data-source="WEB_USER"
        />
      </body>
    </html>
  );
}
