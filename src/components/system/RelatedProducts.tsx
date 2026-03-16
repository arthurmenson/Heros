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
      // and only if the container actually has horizontal overflow
      if (
        Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
        scrollContainer.scrollWidth > scrollContainer.clientWidth
      ) {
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
                  className="flex-shrink-0 w-80 border border-gray-200 rounded-2xl overflow-hidden bg-white flex flex-col h-full"
                >
                  {/* Header: Title and Price at the top */}
                  <div className="p-6 flex flex-col min-h-[100px] md:min-h-[110px]">
                    <div className="flex justify-between items-start gap-4">
                      <h3
                        className="text-xl md:text-2xl leading-tight flex-1"
                        style={{ fontFamily: "'Recoleta', serif", fontWeight: 400 }}
                      >
                        {relatedProduct.title}
                      </h3>
                      {relatedProduct.price && (
                        <div className="text-right flex-shrink-0">
                          <p
                            className="text-xl md:text-2xl font-bold flex items-baseline justify-end"
                            style={{ fontFamily: "'Rethink Sans', sans-serif", fontWeight: 700 }}
                          >
                            ${relatedProduct.price}
                            {relatedProduct.frequency && (
                              <span className="text-sm font-normal text-gray-400 ml-0.5">
                                /{relatedProduct.frequency === "month" ? "mo" : relatedProduct.frequency}
                              </span>
                            )}
                          </p>
                          <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold leading-[1.1] mt-1">
                            STARTING<br />PRICE
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Product Image */}
                  <div className="h-64 md:h-72 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] relative group">
                    {firstImage ? (
                      <StrapiImage
                        url={firstImage.url}
                        alternativeText={relatedProduct.title}
                        className="w-full h-full object-cover object-center transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]" />
                    )}
                    {relatedProduct.tag && (
                      <div className="absolute top-3 right-3 z-10">
                        <span
                          className="inline-flex gap-1.5 items-center bg-black/80 backdrop-blur-sm text-white text-[11px] px-3 py-1.5 rounded-full shadow-lg border border-white/10"
                          style={{
                            fontFamily: "'Rethink Sans', sans-serif",
                            fontWeight: 600,
                          }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-star w-[11px] h-[11px] fill-current"
                            aria-hidden="true"
                          >
                            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                          </svg>
                          {relatedProduct.tag}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bottom: Buttons */}
                  <div className="p-6 mt-auto">
                    <div className="flex gap-2">
                      <Link
                        href={`/${category.slug}/${relatedProduct.slug}`}
                        className="flex-1 border border-gray-200 text-black px-4 py-3 rounded-full hover:bg-gray-50 transition-all text-sm font-bold text-center"
                        style={{
                          fontFamily: "'Rethink Sans', sans-serif",
                        }}
                      >
                        Learn More
                      </Link>
                      {relatedProduct.buy_url ? (
                        <Link
                          href={relatedProduct.buy_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-black text-white px-4 py-3 rounded-full hover:bg-gray-800 transition-all text-sm font-bold flex items-center justify-center text-center"
                          style={{
                            fontFamily: "'Rethink Sans', sans-serif",
                          }}
                        >
                          Get Started
                        </Link>
                      ) : (
                        <button
                          disabled
                          className="flex-1 bg-gray-400 text-white px-4 py-3 rounded-full text-sm font-bold cursor-not-allowed flex items-center justify-center text-center"
                          style={{
                            fontFamily: "'Rethink Sans', sans-serif",
                          }}
                        >
                          Out of stock
                        </button>
                      )}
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

