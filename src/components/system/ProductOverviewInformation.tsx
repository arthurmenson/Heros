"use client";

import { Product } from "@/types";
import Link from "next/link";
import { useState } from "react";
import { StrapiImage } from "./StrapiImage";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface ProductOverviewInformationProps {
  product: Product;
}

export function ProductOverviewInformation({
  product,
}: ProductOverviewInformationProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  if (!product.overview_information) {
    return null;
  }

  const overview = product.overview_information;

  // Handle features - check if it's an array or single object
  const features = Array.isArray(overview.features)
    ? overview.features
    : overview.features
    ? [overview.features]
    : [];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Parse title to handle superscript (℞)
  const renderTitle = (title: string) => {
    if (title.includes("<sup>") || title.includes("℞")) {
      // Handle HTML-like superscript or direct superscript character
      const parts = title.split(/(℞|<sup[^>]*>.*?<\/sup>)/);
      return (
        <>
          {parts.map((part, i) => {
            if (part === "℞" || part.match(/<sup[^>]*>.*?<\/sup>/)) {
              const supText = part === "℞" ? "℞" : part.replace(/<[^>]*>/g, "");
              return (
                <sup key={i} className="text-lg align-super ml-1">
                  {supText}
                </sup>
              );
            }
            return <span key={i}>{part}</span>;
          })}
        </>
      );
    }
    return title;
  };

  return (
    <section className="bg-white my-12 lg:my-32 rounded-2xl shadow-lg border border-gray-200 p-4 lg:p-12">
      {/* Header Section */}
      <div className="mb-12">
        {overview.pretitle && (
          <p className="text-sm text-gray-600 mb-3">{overview.pretitle}</p>
        )}
        {overview.title && (
          <h2
            className="text-4xl mb-4"
            style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
          >
            {renderTitle(overview.title)}
          </h2>
        )}
        {overview.description && (
          <p className="text-xl text-gray-700">{overview.description}</p>
        )}
      </div>

      {/* Features Section */}
      {features.length > 0 && (
        <div className="space-y-5 mb-12">
          {features.map((feature, index) => {
            return (
              <div key={feature.id || index} className="flex items-start gap-4 pl-1">
                <div className="mt-0.5 flex-shrink-0">
                  {feature.icon && (
                    <StrapiImage
                      url={feature.icon.url}
                      alternativeText={feature.text}
                      className={`w-6 h-6`}
                    />
                  )}
                </div>
                <p className="text-lg leading-relaxed">{feature.text}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Safety Info Section */}
      {(overview.info_title || overview.info_content) && (
        <div className="mb-12 p-5 bg-gray-100 rounded-xl border-l-4 border-gray-400">
          <p className="text-xs text-gray-700 leading-relaxed">
            {overview.info_title && (
              <span className="font-semibold">{overview.info_title}: </span>
            )}
            {overview.info_content}
          </p>
        </div>
      )}

      {/* Consultation Button */}
      <div className="flex gap-4 mb-16">
        {overview.consultation_url ? (
          <Link
            href={overview.consultation_url}
            className="flex-1 bg-black text-white py-4 px-6 rounded-full hover:bg-gray-800 transition-colors font-medium text-center"
          >
            Start now
          </Link>
        ) : (
          <button
            disabled
            className="flex-1 bg-gray-400 text-white py-4 px-6 rounded-full cursor-not-allowed font-medium text-center"
          >
            Coming soon
          </button>
        )}
      </div>

      {/* FAQs Section */}
      {overview.faqs && overview.faqs.length > 0 && (
        <div>
          <h3
            className="text-2xl mb-6"
            style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
          >
            Frequently Asked Questions
          </h3>
          <div className="space-y-1">
            {overview.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="border-b border-gray-300">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between text-left py-5 hover:text-gray-700 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-semibold pr-4">
                      {faq.Question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <ChevronDown
                        className="flex-shrink-0 text-gray-600"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 text-gray-700 leading-relaxed">
                          {faq.Answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      {overview.disclaimer && (
        <div className="mt-10 pt-8 border-t border-gray-300">
          <p className="text-xs text-gray-600 leading-relaxed">
            {overview.disclaimer}
          </p>
        </div>
      )}
    </section>
  );
}

