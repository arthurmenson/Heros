import { BASE_URL, Token } from "@/var/cms";
import { generateBreadcrumbStructuredData, StructuredData } from "@/lib/seo";
import Faqs, { FAQItem } from "@/components/system/Faqs";

async function getData() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const pageRes = await fetch(`${BASE_URL}/api/faqs`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  const { data: pageData }: { data: FAQItem[] } = await pageRes.json();

  return { pageData };
}

// Force static generation for the page
export const dynamic = "force-static";

export default async function Main() {
  const { pageData } = await getData();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com";

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: "Home", url: baseUrl },
    { name: "Frequently asked questions", url: `${baseUrl}/faq` },
  ]);

  return (
    <>
      <StructuredData data={breadcrumbStructuredData} />
      <div className="my-10 md:my-20">
        <Faqs title="Frequently asked questions" faqs={pageData} />
      </div>
    </>
  );
}
