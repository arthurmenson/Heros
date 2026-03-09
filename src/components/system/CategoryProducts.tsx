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
        <div className="mb-12 md:mb-16 text-center">
          <h2
            className="text-3xl md:text-4xl mb-3 md:mb-4 text-center font-bold"
            style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
          >
            {title || "You may also like"}
          </h2>
          <p className="text-lg text-gray-600">
            Enhance your results with these complementary treatments
          </p>
        </div>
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
              <div key={product.id || product.documentId} className="group relative flex-shrink-0 w-80 border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white cursor-pointer hover:border-gray-300">
                {/* Product Image */}
                <div className="h-48 md:h-64 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]">
                  {product.thumbnail && (
                    <StrapiImage
                      url={product.thumbnail.url}
                      alternativeText={product.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5 md:p-6">
                  {/* Tag Badge */}
                  {product.tag && (
                    <span
                      className="inline-block bg-[#e6b591] text-white text-xs px-3 py-1 rounded-full mb-2"
                      style={{ fontFamily: "'Rethink Sans', sans-serif", fontWeight: 600 }}
                    >
                      {product.tag}
                    </span>
                  )}

                  {/* Title */}
                  <h3
                    className="text-lg md:text-xl mb-2"
                    style={{
                      fontFamily: "'Recoleta', serif",
                      fontWeight: 400,
                    }}
                  >
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4">
                    {product.description}
                  </p>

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

                  {/* Info */}
                  {product.info && (
                    <p
                      className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-4"
                      style={{
                        fontFamily: "'Rethink Sans', sans-serif",
                      }}
                    >
                      {product.info}
                    </p>
                  )}

                  {/* Price Section with Border */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-gray-200 gap-3">
                    <span
                      className="text-xl md:text-2xl"
                      style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
                    >
                      ${product.price}
                      {product.frequency && (
                        <span className="text-gray-600 text-sm">
                          /{product.frequency}
                        </span>
                      )}
                    </span>
                    
                    {/* Learn More Button */}
                    <button
                      className="bg-black text-white px-5 md:px-6 py-2 rounded-full hover:bg-gray-800 transition-colors text-sm w-full sm:w-auto text-center"
                      onClick={(e) => {
                        e.preventDefault();
                        // Navigate on click
                        window.location.href = `/${category.slug}/${product.slug}`;
                      }}
                      style={{
                        fontFamily: "'Rethink Sans', sans-serif",
                        fontWeight: 600,
                      }}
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
    </section>
  );
}
