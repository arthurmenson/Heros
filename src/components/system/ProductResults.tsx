"use client";

import { Product } from "@/types";
import { StrapiImage } from "./StrapiImage";

interface ProductResultsProps {
  product: Product;
}

export function ProductResults({ product }: ProductResultsProps) {
  const resultsData = product.results;

  if (!resultsData || !resultsData.results || resultsData.results.length === 0) {
    return null;
  }

  const { pretitle, title, description, image, results } = resultsData;

  return (
    <section className="product-results py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          {pretitle && (
            <div className="inline-block bg-[#e6b591] text-white px-4 py-2 rounded-full mb-6 text-sm font-semibold">
              {pretitle}
            </div>
          )}
          {title && (
            <h2
              className="text-3xl md:text-5xl mb-6"
              style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              {description}
            </p>
          )}
          <div className="space-y-6">
            {results.map((result, index) => (
              <div key={`result-${index}`} className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#e6b591] rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {result.number}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-semibold">{result.title}</p>
                  <p className="text-gray-600">{result.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {image && (
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <StrapiImage
              url={image.url}
              alternativeText={image.alternativeText || title || "Results"}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}

