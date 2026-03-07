import { BASE_URL } from "@/var/cms";
import type { Product, CategoryData } from "@/types";
import Link from "next/link";
import { ProductDetailContent } from "@/components/system/ProductDetailContent";
import { ProductTabsInformation } from "@/components/system/ProductTabsInformation";
import { ProductOverviewInformation } from "@/components/system/ProductOverviewInformation";
import { ProductCardsCTA } from "@/components/system/ProductCardsCTA";
import { HowItWorksBlock } from "@/components/system/HowItWorksBlock";
import { ProductResults } from "@/components/system/ProductResults";
import { ProductReviews } from "@/components/system/ProductReviews";
import { CTABanner } from "@/components/system/CTABanner";
import { RelatedProducts } from "@/components/system/RelatedProducts";
import ImageWithFeatures from "@/components/system/ImageWithFeatures";
import FaqsInline from "@/components/system/FaqsInline";
import CategoryProducts from "@/components/system/CategoryProducts";
import { generateProductMetadata, generateProductStructuredData, StructuredData, generateBreadcrumbStructuredData } from "@/lib/seo";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getProduct(slug: string) {
  const res = await fetch(`${BASE_URL}/api/product-by-slug/${slug}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const { data }: { data: Product } = await res.json();
  return data;
}

async function getCategoryData(categorySlug: string) {
  const res = await fetch(`${BASE_URL}/api/category-by-slug/${categorySlug}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const { data }: CategoryData = await res.json();
  return data;
}

// Generate static params for all products
export async function generateStaticParams() {
  try {
    const categoryRes = await fetch(
      `${BASE_URL}/api/category-by-slug/sexual-health`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    if (!categoryRes.ok) {
      return [];
    }

    const { data: categoryData }: CategoryData = await categoryRes.json();

    if (!categoryData.products || categoryData.products.length === 0) {
      return [];
    }

    return categoryData.products
      .filter((product) => product && product.slug)
      .map((product) => ({
        slug: product.slug,
      }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

// Force static generation for the page
export const dynamic = "force-static";

// Generate SEO metadata for product page
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  
  if (!product) {
    return generateProductMetadata({
      title: "Product Not Found",
      description: "The requested product could not be found.",
    } as Product, process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com");
  }

  return generateProductMetadata(product, process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com");
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct((await params).slug);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com";

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Link href="/sexual-health" className="text-blue-600 hover:underline">
            Back to Sexual Health
          </Link>
        </div>
      </div>
    );
  }

  // Generate structured data
  const productStructuredData = generateProductStructuredData(product, baseUrl);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: "Home", url: baseUrl },
    { name: "Sexual Health", url: `${baseUrl}/sexual-health` },
    { name: product.title, url: `${baseUrl}/sexual-health/${product.slug}` },
  ]);

  // Get category data for related products
  const categorySlug = product.category?.slug || product.category_as_treatment?.slug;
  let categoryProducts: Product[] = [];
  
  if (categorySlug) {
    const categoryData = await getCategoryData(categorySlug);
    if (categoryData) {
      categoryProducts = [
        ...(categoryData.products || []),
        ...(categoryData.treatments || []),
      ];
    }
  }

  return (
    <>
      <StructuredData data={[productStructuredData, breadcrumbStructuredData]} />
      <ProductDetailContent product={product} />
      {categoryProducts.length > 0 && (
        <CategoryProducts
          currentProductId={product.id}
          products={categoryProducts}
          categorySlug={categorySlug || "sexual-health"}
          title="Other treatment options"
        />
      )}
      <ProductTabsInformation product={product} />
      <ProductOverviewInformation product={product} />
      <ProductCardsCTA product={product} />
      {product.features_tabs && product.features_tabs.features && product.features_tabs.fallbackImage && (
        <ImageWithFeatures 
          title={product.features_tabs.title} 
          description={product.features_tabs.description} 
          features={product.features_tabs.features} 
          fallbackImage={product.features_tabs.fallbackImage} 
        />
      )}
      <HowItWorksBlock product={product} />
      <ProductResults product={product} />
      <ProductReviews product={product} />
      {product.faqs && product.faqs.faqs && product.faqs.faqs.length > 0 && (
        <FaqsInline title={product.faqs.title} faqs={product.faqs.faqs} />
      )}
      {product.cta_banner && <CTABanner {...product.cta_banner} />}
      <RelatedProducts product={product} />
    </>
  );
}
