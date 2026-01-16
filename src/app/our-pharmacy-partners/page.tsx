import { BASE_URL } from "@/var/cms";
import { generateBreadcrumbStructuredData, StructuredData } from "@/lib/seo";
import Partner, { type PartnerProps } from "@/components/system/Partner";

interface PharmacyData {
  title: string;
  description: string;
  partners: PartnerProps[];
}

async function getData() {
  const pageRes = await fetch(`${BASE_URL}/api/pharmacy`, {
    method: "GET",
    cache: "no-store",
  });

  const { data: pageData }: { data: PharmacyData } = await pageRes.json();

  return { pageData };
}

// Force static generation for the page
export const dynamic = "force-static";

export default async function Main() {
  const { pageData } = await getData();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com";

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: "Home", url: baseUrl },
    { name: "Our pharmacy partners", url: `${baseUrl}/our-pharmacy-partners` },
  ]);

  return (
    <>
      <StructuredData data={breadcrumbStructuredData} />
      <div className="my-10 md:my-20">
        <h1 className="text-3xl font-bold mb-4">{pageData.title}</h1>
        <p className="text-lg mb-8">{pageData.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pageData.partners.map((partner, index) => (
            <Partner key={index} {...partner} />
          ))}
        </div>
      </div>
    </>
  );
}
