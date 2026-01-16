import type { Metadata } from "next";
import type { Product, CategoryData } from "@/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://heroshealth.com";
const SITE_NAME = "Heros Health";
const DEFAULT_DESCRIPTION = "All science. No shame. All HEROS.";
const DEFAULT_IMAGE = "https://cdn.prod.website-files.com/682f5a8cf58ac9034f80ba80/690efb47328a3e0af978004d_New%20Project%20(15).png";

export interface SEOConfig {
  title: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
  noindex?: boolean;
  nofollow?: boolean;
  canonical?: string;
}

/**
 * Generate metadata for Next.js pages
 */
export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description = DEFAULT_DESCRIPTION,
    keywords = [],
    image = DEFAULT_IMAGE,
    url,
    type = "website",
    noindex = false,
    nofollow = false,
    canonical,
  } = config;

  const fullTitle = title.includes(SITE_NAME) ? title : `${SITE_NAME} | ${title}`;
  const pageUrl = url || SITE_URL;
  const canonicalUrl = canonical || pageUrl;
  
  // OpenGraph only supports "website" | "article", so map "product" to "website"
  const openGraphType: "website" | "article" = type === "product" ? "website" : type;

  return {
    title: fullTitle,
    description,
    keywords: keywords.length > 0 ? keywords.join(", ") : undefined,
    robots: {
      index: !noindex,
      follow: !nofollow,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: openGraphType,
      title: fullTitle,
      description,
      url: pageUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@heroshhealth",
      site: "@heroshhealth",
    },
    metadataBase: new URL(SITE_URL),
  };
}

/**
 * Generate metadata for product pages
 */
export function generateProductMetadata(product: Product, baseUrl: string = SITE_URL): Metadata {
  // Use category if available, otherwise fall back to category_as_treatment
  const category = product.category || product.category_as_treatment;
  const categorySlug = category?.slug;
  
  // Build product URL - use category slug if available, otherwise just use product slug
  const productUrl = categorySlug 
    ? `${baseUrl}/${categorySlug}/${product.slug}`
    : `${baseUrl}/${product.slug}`;
  
  const productImage = product.thumbnail?.url || product.gallery?.[0]?.url || DEFAULT_IMAGE;
  const productDescription = product.description || product.overview || DEFAULT_DESCRIPTION;
  
  // Extract keywords from product data
  const keywords = [
    product.title,
    category?.title,
    product.tag,
    ...(product.short_features?.map(f => f.text) || []),
  ].filter(Boolean);

  return generateMetadata({
    title: product.title,
    description: productDescription,
    keywords,
    image: productImage,
    url: productUrl,
    type: "product",
    canonical: productUrl,
  });
}

/**
 * Generate metadata for category pages
 */
export function generateCategoryMetadata(
  category: CategoryData["data"],
  baseUrl: string = SITE_URL
): Metadata {
  const categoryUrl = `${baseUrl}/${category.slug}`;
  const categoryDescription = category.description || DEFAULT_DESCRIPTION;
  
  const keywords = [
    category.title,
    category.tag,
    ...(category.short_features?.map(f => f.text) || []),
  ].filter(Boolean);

  return generateMetadata({
    title: category.title,
    description: categoryDescription,
    keywords,
    url: categoryUrl,
    type: "website",
    canonical: categoryUrl,
  });
}

/**
 * Generate structured data (JSON-LD) for products
 */
export function generateProductStructuredData(product: Product, baseUrl: string = SITE_URL) {
  // Use category if available, otherwise fall back to category_as_treatment
  const category = product.category || product.category_as_treatment;
  const categorySlug = category?.slug;
  
  // Build product URL - use category slug if available, otherwise just use product slug
  const productUrl = categorySlug 
    ? `${baseUrl}/${categorySlug}/${product.slug}`
    : `${baseUrl}/${product.slug}`;
  
  const productImage = product.thumbnail?.url || product.gallery?.[0]?.url || DEFAULT_IMAGE;
  
  const structuredData: any = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || product.overview || "",
    image: productImage,
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: product.buy_url || productUrl,
    },
    aggregateRating: product.rating_score
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating_score,
          reviewCount: product.reviews || "0",
        }
      : undefined,
  };
  
  // Only include category if it exists
  if (category?.title) {
    structuredData.category = category.title;
  }
  
  return structuredData;
}

/**
 * Generate structured data (JSON-LD) for organization
 */
export function generateOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: DEFAULT_IMAGE,
    sameAs: [
      // Add social media links here if available
    ],
  };
}

/**
 * Generate structured data (JSON-LD) for breadcrumbs
 */
export function generateBreadcrumbStructuredData(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate structured data (JSON-LD) for FAQ pages
 */
export function generateFAQStructuredData(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Component to render structured data as JSON-LD script tag
 */
export function StructuredData({ data }: { data: object | object[] }) {
  const jsonLd = Array.isArray(data) ? data : [data];
  
  return (
    <>
      {jsonLd.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}

