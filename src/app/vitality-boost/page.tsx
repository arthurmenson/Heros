import { BASE_URL, Token } from "@/var/cms";
import type { CategoryData, DynamicData } from "@/types";
import renderComponents from "@/lib/renderComponents";
import CategoryHeader from "@/components/system/CategoryHeader";
import { CategoryDetailContent } from "@/components/system/CategoryDetailContent";
import TreatmentGrid from "@/components/system/TreatmentGrid";
import { generateCategoryMetadata, generateBreadcrumbStructuredData, StructuredData } from "@/lib/seo";
import type { Metadata } from "next";

async function getData() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const pageRes = await fetch(`${BASE_URL}/api/vitality-boost`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  const { data: pageData }: DynamicData = await pageRes.json();

  const categoryRes = await fetch(`${BASE_URL}/api/category-by-slug/vitality-boost`, {
    method: "GET",
    cache: "no-store"
  });

  const { data: categoryData }: CategoryData = await categoryRes.json();

  return { pageData, categoryData };
}

// Force static generation for the page
export const dynamic = "force-static";

// Generate SEO metadata for weight loss category page
export async function generateMetadata(): Promise<Metadata> {
  const { categoryData } = await getData();
  return generateCategoryMetadata(categoryData);
}

export default async function Main() {
  const { pageData, categoryData } = await getData();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com";

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: "Home", url: baseUrl },
    { name: categoryData.title, url: `${baseUrl}/${categoryData.slug}` },
  ]);

  return (
    <>
      <StructuredData data={breadcrumbStructuredData} />
      <div>
        <CategoryHeader {...categoryData} />
        <CategoryDetailContent category={categoryData} />
        <TreatmentGrid
          treatments={categoryData.treatments}
          consultationUrl={categoryData.consultation_url}
        />
        {renderComponents(pageData.blocks)}
      </div>
    </>
  )
}
