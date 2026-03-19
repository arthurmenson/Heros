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
      scrollContainer.style.cursor = "grabbing";
      scrollContainer.style.scrollBehavior = "auto";
    };

    const handleMouseLeave = () => {
      setIsDragging(false);
      if (scrollContainer) {
        scrollContainer.style.cursor = "grab";
        scrollContainer.style.scrollBehavior = "smooth";
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (scrollContainer) {
        scrollContainer.style.cursor = "grab";
        scrollContainer.style.scrollBehavior = "smooth";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = (x - startX) * 2;
      scrollContainer.scrollLeft = scrollLeft - walk;
    };

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });
    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);
    scrollContainer.addEventListener("mouseup", handleMouseUp);
    scrollContainer.addEventListener("mousemove", handleMouseMove);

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
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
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
            const category = product.category ? product.category : product.category_as_treatment;

            if (!category || !category.slug || !product.slug) return null;

            return (
              <Link
                key={product.id || product.documentId}
                href={`/${category.slug}/${product.slug}`}
                className="relative flex-shrink-0 w-80 border border-gray-200 rounded-2xl overflow-hidden bg-white flex flex-col h-full hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
              >
                {/* Minimal or empty header – no title, no price, no badge */}
                <div className="h-0" /> {/* or remove entirely if not needed */}

                {/* Image container with overlaid badges */}
                <div className="h-64 md:h-72 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] relative flex-1">
                  {product.thumbnail && (
                    <StrapiImage
                      url={product.thumbnail.url}
                      alternativeText={product.title}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  )}

                  {/* For Women – top-left on image */}
                  {product.for_women && (
                    <div className="absolute top-3 left-3 z-10">
                      <span
                        className="inline-block px-3 py-1 bg-pink-50/90 backdrop-blur-sm text-pink-600 rounded-full border border-pink-100 shadow-sm"
                        style={{
                          fontFamily: "'Rethink Sans', sans-serif",
                          fontWeight: 600,
                          fontSize: "10px",
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                        }}
                      >
                        For Women
                      </span>
                    </div>
                  )}

                  {/* Existing tag badge – top-right */}
                  {product.tag && (
                    <div className="absolute top-3 right-3 z-10 pointer-events-none">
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
                        >
                          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                        </svg>
                        {product.tag}
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}