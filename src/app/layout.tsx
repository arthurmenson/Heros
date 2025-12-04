import type { Metadata } from "next";
import "./globals.css";
import { Rethink_Sans } from "next/font/google";
import localFont from "next/font/local";

const basic = Rethink_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-basic",
});

const heading = localFont({
  src: "../../public/fonts/recoleta/Recoleta SemiBold.woff2",
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Fix the skin‍ Personalized. Powerful.",
  description: "All science. No shame. All HEROS.",
  openGraph: {
    title: "Fix the skin‍ Personalized. Powerful.",
    description: "All science. No shame. All HEROS.",
    images: [
      "https://cdn.prod.website-files.com/682f5a8cf58ac9034f80ba80/690efb47328a3e0af978004d_New%20Project%20(15).png",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fix the skin‍ Personalized. Powerful.",
    description: "All science. No shame. All HEROS.",
    images: [
      "https://cdn.prod.website-files.com/682f5a8cf58ac9034f80ba80/690efb47328a3e0af978004d_New%20Project%20(15).png",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${basic.variable} ${heading.variable}`}>
      <head>
        <link rel="icon" href="/icon.png" sizes="any" />
      </head>      
      <body className="antialiased">{children}</body>
    </html>
  );
}
