"use client";

import Link from "next/link";
import { Product } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { Check } from "lucide-react";
import { useRef, useEffect, useState } from "react";

interface TreatmentGridProps {
  treatments: Product[] | null;
  title?: string;
  consultationUrl?: string;
}

export default function TreatmentGrid({
  treatments,
  title,
}: TreatmentGridProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  if (!treatments || treatments.length === 0) {
    return null;
  }

  return (
    <section className="my-12 md:my-20" id="treatments">
      <h2
        className={`text-3xl md:text-4xl mb-8 md:mb-12 ${title ? "text-center" : ""}`}
        style={{ fontFamily:"'Recoleta', serif", fontWeight: 600 }}
      >
        {title || "Available Treatments"}
      </h2>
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
            #treatments .overflow-x-auto::-webkit-scrollbar {
              display: none;
            }
          `
        }} />
        <div className="flex gap-6 md:gap-8 pb-4 px-4 md:px-8 min-w-min">
        {treatments
          .filter((t) => t && t.slug && ((t.category && t.category.slug) || (t.category_as_treatment && t.category_as_treatment.slug)))
          .map((treatment) => (
          <div
            key={treatment.id || treatment.documentId}
            className="flex-shrink-0 w-80 border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow bg-white"
          >
            <div className="h-64 md:h-80 overflow-hidden bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5]">
              {treatment.thumbnail && (
                <StrapiImage
                  url={treatment.thumbnail.url}
                  alternativeText={treatment.title}
                  className="w-full h-full object-cover object-center"
                />
              )}
            </div>
            <div className="p-6 md:p-8">
              {treatment.tag && (
                <span
                  className="inline-flex gap-2 items-center bg-[#000000] text-white text-xs px-3 py-1 rounded-full mb-3"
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
                    className="lucide lucide-star w-[14px] h-[14px] fill-current"
                    aria-hidden="true"
                  >
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                  </svg>
                  {treatment.tag}
                </span>
              )}
              <h3
                className="text-xl md:text-2xl mb-3"
                style={{ fontFamily:"'Recoleta', serif", fontWeight: 400 }}
              >
                {treatment.title}
              </h3>
              <p
                className="text-gray-600 mb-4"
                style={{
                  fontFamily: "'Rethink Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                {treatment.description}
              </p>
              {treatment.short_features &&
                treatment.short_features.length > 0 && (
                  <div className="space-y-2 mb-6">
                    {treatment.short_features.map((feature, index) => (
                      <div
                        key={feature.id || index}
                        className="flex items-start gap-2"
                      >
                        <Check
                          className="lucide lucide-check text-[#e6b591] flex-shrink-0 mt-1"
                          width={16}
                          height={16}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span
                          className="text-sm"
                          style={{ fontFamily: "'Rethink Sans', sans-serif" }}
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between pt-6 border-t border-gray-200 gap-4">
                <div>
                  <p
                    className="text-xl"
                    style={{ fontFamily:"'Recoleta', serif", fontWeight: 600 }}
                  >
                    ${treatment.price}
                    {treatment.frequency &&
                      `/${
                        treatment.frequency === "month"
                          ? "mo"
                          : treatment.frequency
                      }`}
                  </p>
                  <p
                    className="text-xs md:text-sm text-gray-600"
                    style={{ fontFamily: "'Rethink Sans', sans-serif" }}
                  >
                    Starting price
                  </p>
                </div>
                <div className="flex gap-3">
                  <Link
                    href={`/${treatment.category_as_treatment.slug}/${treatment.slug}`}
                    className="border border-gray-300 px-4 md:px-6 py-2.5 md:py-3 rounded-full hover:bg-gray-50 transition-colors text-sm md:text-base text-center"
                    style={{
                      fontFamily: "'Rethink Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    Learn More
                  </Link>
                  {treatment.buy_url ? (
                    <Link
                      href={treatment.buy_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all text-sm shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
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
                      className="bg-gray-400 text-white px-5 py-2.5 rounded-full text-sm shadow-lg cursor-not-allowed flex items-center justify-center"
                      style={{
                        fontFamily: "'Rethink Sans', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Out of stock
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}        </div>      </div>
    </section>
  );
}
