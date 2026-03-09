"use client";

import { Product } from "@/types";
import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { useRef, useEffect, useState } from "react";

interface RelatedProductsProps {
  product: Product;
}

export function RelatedProducts({ product }: RelatedProductsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleWheel = (e: WheelEvent) => {
      // Only apply horizontal scroll for vertical wheel movement
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        scrollContainer.scrollLeft += e.deltaY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsDragging(true);
      setStartX(e.pageX - scrollContainer.offsetLeft);
      setScrollLeft(scrollContainer.scrollLeft);
      scrollContainer.style.cursor = 'grabbing';
    };

    const handleMouseLeave = () => {
      setIsDragging(false);
      if (scrollContainer) scrollContainer.style.cursor = 'grab';
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (scrollContainer) scrollContainer.style.cursor = 'grab';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = (x - startX) * 2; // Scroll speed multiplier
      scrollContainer.scrollLeft = scrollLeft - walk;
    };

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });
    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);
    scrollContainer.addEventListener("mouseup", handleMouseUp);
    scrollContainer.addEventListener("mousemove", handleMouseMove);

    // Set initial cursor
    scrollContainer.style.cursor = 'grab';

    return () => {
      scrollContainer.removeEventListener("wheel", handleWheel);
      scrollContainer.removeEventListener("mousedown", handleMouseDown);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
      scrollContainer.removeEventListener("mouseup", handleMouseUp);
      scrollContainer.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDragging, startX, scrollLeft]);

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
        <div 
          className="w-full overflow-x-auto" 
          ref={scrollContainerRef} 
          style={{ 
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none', // IE and Edge
          }}
        >
          <style dangerouslySetInnerHTML={{
            __html: `
              .related-products .overflow-x-auto::-webkit-scrollbar {
                display: none;
              }
            `
          }} />
          <div className="flex gap-6 md:gap-8 pb-4 px-4 md:px-8 min-w-min">
            {validRelated.map((relatedProduct, index) => {
              const firstImage = relatedProduct.gallery && relatedProduct.gallery.length > 0
                ? relatedProduct.gallery[0]
                : null;

              const category = relatedProduct.category ? relatedProduct.category : relatedProduct.category_as_treatment;
              if (!category || !category.slug) return null; // extra guard

              return (
                <div
                  key={`related-product-${index}`}
                  className="flex-shrink-0 w-80 border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-48 block md:h-64 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]">
                    {firstImage ? (
                      <StrapiImage
                        url={firstImage.url}
                        alternativeText={relatedProduct.title}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]" />
                    )}
                  </div>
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
                      {relatedProduct.title}
                    </h3>
                    <p
                      className="text-sm text-gray-600 mb-4"
                      style={{ fontFamily: "'Rethink Sans', sans-serif" }}
                    >
                      {relatedProduct.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-gray-200 gap-3">
                      <span
                        className="text-xl md:text-2xl"
                        style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
                      >
                        ${relatedProduct.price}/{relatedProduct.frequency}
                      </span>
                      <button
                        onClick={() => {
                          window.location.href = `/${category.slug}/${relatedProduct.slug}`;
                        }}
                        className="bg-black text-white px-5 md:px-6 py-2 rounded-full hover:bg-gray-800 transition-colors text-sm w-full sm:w-auto text-center"
                        style={{ fontFamily: "'Rethink Sans', sans-serif", fontWeight: 600 }}
                      >
                        Learn more
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

