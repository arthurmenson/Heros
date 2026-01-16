import { generateMetadata as generateSEOMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

// Force static generation for the page
export const dynamic = "force-static";

// Generate SEO metadata for hair regrowth page
export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com";
  return generateSEOMetadata({
    title: "Blog",
    description: "Discover the latest insights on Heros Health.",
    keywords: ["blog", "Heros Health"],
    url: `${baseUrl}/blog`,
    type: "website",
  });
}

export default function Main() {
  return (
    <ComingSoon />
  );
}
