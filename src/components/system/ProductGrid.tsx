"use client";

import Link from "next/link";
import { Product } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { useRef, useEffect, useState } from "react";

interface ProductGridProps {
  products: Product[];
  title?: string;
  consultationUrl?: string;
}

export default function ProductGrid({ products, title }: ProductGridProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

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

    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);
    scrollContainer.addEventListener("mouseup", handleMouseUp);
    scrollContainer.addEventListener("mousemove", handleMouseMove);

    // Set initial cursor
    scrollContainer.style.cursor = 'grab';

    return () => {
      scrollContainer.removeEventListener("mousedown", handleMouseDown);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
      scrollContainer.removeEventListener("mouseup", handleMouseUp);
      scrollContainer.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDragging, startX, scrollLeft]);

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section id="products-grid" className="my-32">
      {title && (
        <h2
          className="text-3xl md:text-4xl mb-12 text-center font-bold"
          style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
        >
          {title}
        </h2>
      )}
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
            #products-grid .overflow-x-auto::-webkit-scrollbar {
              display: none;
            }
          `
        }} />
        <div className="flex gap-6 md:gap-8 pb-4 px-4 md:px-8 min-w-min">
        {products
          .filter((p) => p && p.slug && ((p.category && p.category.slug) || (p.category_as_treatment && p.category_as_treatment.slug)))
          .map((product) => {
          const category = product.category
            ? product.category
            : product.category_as_treatment;
          if (!category || !category.slug) return null; // guard
          return (
            <div key={product.id || product.documentId} className="group flex-shrink-0 w-80">
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                {/* thumbnail */}
                {product.thumbnail && (
                  <div className="flex flex-col items-center justify-center mb-8 py-6">
                    <StrapiImage
                      url={product.thumbnail.url}
                      alternativeText={product.title}
                    />
                  </div>
                )}

                {/* Product info */}
                <div className="text-center mb-6">
                  <h3
                    className="text-2xl mb-3"
                    style={{
                      fontFamily: "'Recoleta', serif",
                      fontWeight: 600,
                    }}
                  >
                    {product.title}
                  </h3>
                  {product.for_women && (
                    <div className="mb-3">
                      <span
                        className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 rounded-full"
                        style={{
                          fontFamily: "'Rethink Sans', sans-serif",
                          fontWeight: 600,
                          fontSize: "11px",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        For Women
                      </span>
                    </div>
                  )}
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div
                    className="text-xs uppercase tracking-wider text-gray-500 mb-1"
                    style={{
                      fontFamily: "'Rethink Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {product.info}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 justify-center">
                  {product.buy_url ? (
                    <Link
                      href={product.buy_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all text-sm shadow-lg hover:shadow-xl transform hover:scale-105"
                      style={{
                        fontFamily: "'Rethink Sans', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Get Started
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="bg-gray-400 text-white px-5 py-2.5 rounded-full text-sm shadow-lg cursor-not-allowed"
                      style={{
                        fontFamily: "'Rethink Sans', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Out of stock
                    </button>
                  )}
                  <Link
                    href={`/${category.slug}/${product.slug}`}
                    className="border border-black text-black px-5 py-2.5 rounded-full hover:bg-black hover:text-white transition-all text-sm shadow-lg hover:shadow-xl transform hover:scale-105"
                    style={{
                      fontFamily: "'Rethink Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    Learn More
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
