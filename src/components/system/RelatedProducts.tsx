"use client";

import Link from "next/link";
import { Product } from "@/types";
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

    scrollContainer.style.cursor = "grab";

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
            scrollBehavior: "smooth",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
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

              const category = relatedProduct.category
                ? relatedProduct.category
                : relatedProduct.category_as_treatment;

              if (!category || !category.slug) return null;

              return (
                <Link
                  key={`related-product-${index}`}
                  href={`/${category.slug}/${relatedProduct.slug}`}
                  className="group flex-shrink-0 w-80 relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-lg flex flex-col h-full hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                >
                  {/* Minimal header – no title, no price */}
                  <div className="h-0" />

                  {/* Image container with overlaid badges */}
                  <div className="flex-1 h-64 md:h-72 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] relative">
                    {firstImage ? (
                      <StrapiImage
                        url={firstImage.url}
                        alternativeText={relatedProduct.title}
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]" />
                    )}

                    {/* "For Women" badge – top-left on image */}
                    {relatedProduct.for_women && (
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

                    {/* Tag badge – top-right */}
                    {relatedProduct.tag && (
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
                            aria-hidden="true"
                          >
                            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                          </svg>
                          {relatedProduct.tag}
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}