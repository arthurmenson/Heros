import Link from "next/link";
import { Product } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { Check } from "lucide-react";

interface TreatmentGridProps {
  treatments: Product[] | null;
  title?: string;
  consultationUrl?: string;
}

export default function TreatmentGrid({
  treatments,
  title,
}: TreatmentGridProps) {
  if (!treatments || treatments.length === 0) {
    return null;
  }

  return (
    <section className="my-12 md:my-20" id="treatments">
      <h2
        className={`text-3xl md:text-4xl mb-8 md:mb-12 ${title ? "text-center" : ""}`}
        style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
      >
        {title || "Available Treatments"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
        {treatments.map((treatment) => (
          <div
            key={treatment.id || treatment.documentId}
            className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow bg-white"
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
                  className="inline-block bg-[#e6b591] text-white text-xs px-3 py-1 rounded-full mb-3"
                  style={{
                    fontFamily: "'Rethink Sans', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  {treatment.tag}
                </span>
              )}
              <h3
                className="text-xl md:text-2xl mb-3"
                style={{ fontFamily: "'Recoleta', serif", fontWeight: 400 }}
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
                    className="text-2xl md:text-3xl"
                    style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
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
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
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
        ))}
      </div>
    </section>
  );
}
