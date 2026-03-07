"use client";

import Link from "next/link";
import { Product } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { useRef, useEffect, useState } from "react";

interface CategoryProductsProps {
  currentProductId: string | number;
  products: Product[];
  categorySlug: string;
  title?: string;
}

export default function CategoryProducts({
  currentProductId,
  products,
  categorySlug,
  title,
}: CategoryProductsProps) {
  // Filter out the current product
  const filteredProducts = products.filter(
    (p) => p && p.id && p.id !== currentProductId && p.slug
  );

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

  if (filteredProducts.length === 0) {
    return null;
  }

  return (
    <section id="category-products" className="my-12 md:my-20">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        {title && (
          <h2
            className="text-3xl md:text-4xl mb-8 md:mb-12 text-center font-bold"
            style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
          >
            {title}
          </h2>
        )}
      </div>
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
            #category-products .overflow-x-auto::-webkit-scrollbar {
              display: none;
            }
          `
        }} />
        <div className="flex gap-6 md:gap-8 pb-4 px-4 md:px-8 min-w-min">
          {filteredProducts.map((product) => {
            const category = product.category
              ? product.category
              : product.category_as_treatment;

            if (!category || !category.slug) return null;

            return (
              <Link
                key={product.id || product.documentId}
                href={`/${category.slug}/${product.slug}`}
              >
                <div className="group flex-shrink-0 w-80 border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white cursor-pointer hover:border-gray-300">
                  {/* Product Image */}
                  <div className="h-64 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]">
                    {product.thumbnail && (
                      <StrapiImage
                        url={product.thumbnail.url}
                        alternativeText={product.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-6 md:p-8">
                    {/* Tag */}
                    {product.tag && (
                      <div className="inline-flex items-center gap-2 bg-black text-white text-xs px-3 py-1 rounded-full mb-3">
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
                          className="w-3 h-3 fill-current"
                        >
                          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                        </svg>
                        <span>{product.tag}</span>
                      </div>
                    )}

                    {/* Title */}
                    <h3
                      className="text-lg md:text-xl font-bold mb-2 group-hover:text-gray-700 transition-colors line-clamp-2"
                      style={{
                        fontFamily: "'Recoleta', serif",
                        fontWeight: 600,
                      }}
                    >
                      {product.title}
                    </h3>

                    {/* For Women Badge */}
                    {product.for_women && (
                      <div className="mb-3">
                        <span
                          className="inline-block px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-bold"
                          style={{
                            fontFamily: "'Rethink Sans', sans-serif",
                            letterSpacing: "0.08em",
                          }}
                        >
                          FOR WOMEN
                        </span>
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Info */}
                    {product.info && (
                      <p
                        className="text-xs text-gray-500 uppercase tracking-wider font-bold"
                        style={{
                          fontFamily: "'Rethink Sans', sans-serif",
                        }}
                      >
                        {product.info}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
