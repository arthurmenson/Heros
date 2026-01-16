import { BASE_URL, Token } from "@/var/cms";
import Home_Main from "./home";
import type { DynamicData } from "@/types";
import { generateMetadata as generateSEOMetadata } from "@/lib/seo";
import type { Metadata } from "next";

async function getData() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const homeRes = await fetch(`${BASE_URL}/api/home`, {
    method: "GET",
    headers,
    cache: "force-cache", // Enable static generation (prerendering)
    next: { revalidate: 3600 }, // Revalidate every hour (ISR)
  });

  const { data: homeData }: DynamicData = await homeRes.json();

  return homeData;
}

// Force static generation for the homepage
export const dynamic = 'force-static';

// Generate SEO metadata for homepage
export async function generateMetadata(): Promise<Metadata> {
  return generateSEOMetadata({
    title: "Online Telehealth for Weight Loss, ED & Wellness",
    description: "Doctor-guided GLP-1 weight loss, ED treatment, skincare & more. Fast approvals, discreet delivery, no insurance required.",
    keywords: ["personalized skincare", "health solutions", "medical treatments", "ED treatment", "weight loss", "skincare"],
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com",
    type: "website",
  });
}

export default async function Home() {
  const data = await getData();

  return <Home_Main blocks={data.blocks} />
}
