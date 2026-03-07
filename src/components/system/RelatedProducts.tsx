"use client";

import { Product } from "@/types";
import Link from "next/link";
import { StrapiImage } from "./StrapiImage";

interface RelatedProductsProps {
  product: Product;
}

export function RelatedProducts({ product }: RelatedProductsProps) {
  const { related_products } = product;

  if (!related_products || related_products.length === 0) {
    return null;
  }

  // ensure each related product has slug and a valid category slug before rendering
  const validRelated = related_products.filter(
    (rp) =>
      rp &&
      rp.slug &&
      ((rp.category && rp.category.slug) ||
        (rp.category_as_treatment && rp.category_as_treatment.slug))
  );

  if (validRelated.length === 0) {
    return null;
  }

  return (
    <section className="related-products py-12 md:py-16">
      <div>
        <h2
          className="text-2xl md:text-3xl mb-3 md:mb-4"
          style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
        >
          You may also like
        </h2>
        <p
          className="text-gray-600 mb-6 md:mb-8"
          style={{ fontFamily: "'Rethink Sans', sans-serif" }}
        >
          Enhance your results with these complementary treatments
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {validRelated.map((relatedProduct, index) => {
            const firstImage = relatedProduct.gallery && relatedProduct.gallery.length > 0
              ? relatedProduct.gallery[0]
              : null;

            const category = relatedProduct.category ? relatedProduct.category : relatedProduct.category_as_treatment;
            if (!category || !category.slug) return null; // extra guard

            return (
              <div
                key={`related-product-${index}`}
                className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                <Link
                  className="h-48 block md:h-64 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]"
                  href={`/${category.slug}/${relatedProduct.slug}`}
                >
                  {firstImage ? (
                    <StrapiImage
                      url={firstImage.url}
                      alternativeText={relatedProduct.title}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]" />
                  )}
                </Link>
                <div className="p-5 md:p-6">
                  {relatedProduct.tag && (
                    <span
                      className="inline-block bg-[#e6b591] text-white text-xs px-3 py-1 rounded-full mb-2"
                      style={{ fontFamily: "'Rethink Sans', sans-serif", fontWeight: 600 }}
                    >
                      {relatedProduct.tag}
                    </span>
                  )}
                  <h3
                    className="text-lg md:text-xl mb-2"
                    style={{ fontFamily: "'Recoleta', serif", fontWeight: 400 }}
                  >
                    <Link
                      className="block"
                      href={`/${category.slug}/${relatedProduct.slug}`}
                    >
                      {relatedProduct.title}
                    </Link>
                  </h3>
                  <Link
                    className="block text-sm text-gray-600 mb-4"
                    style={{ fontFamily: "'Rethink Sans', sans-serif" }}
                    href={`/${category.slug}/${relatedProduct.slug}`}
                  >
                    {relatedProduct.description}
                  </Link>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-gray-200 gap-3">
                    <span
                      className="text-xl md:text-2xl"
                      style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
                    >
                      ${relatedProduct.price}/{relatedProduct.frequency}
                    </span>
                    <Link
                      href={`/${category.slug}/${relatedProduct.slug}`}
                      target="_blank"
                      className="bg-black text-white px-5 md:px-6 py-2 rounded-full hover:bg-gray-800 transition-colors text-sm w-full sm:w-auto text-center"
                      style={{ fontFamily: "'Rethink Sans', sans-serif", fontWeight: 600 }}
                    >
                      Learn more
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

