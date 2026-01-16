"use client";

import { Product } from "@/types";
import Link from "next/link";
import { StrapiImage } from "./StrapiImage";

interface ProductCardsCTAProps {
  product: Product;
}

export function ProductCardsCTA({ product }: ProductCardsCTAProps) {
  if (!product.product_cards_cta || !product.product_cards_cta.cards || product.product_cards_cta.cards.length === 0) {
    return null;
  }

  const { title, cards } = product.product_cards_cta;

  return (
    <section className="product-cards-cta py-16 md:py-24">
      <div className="text-center mb-12 md:mb-16">
        <h2
          className="text-3xl md:text-5xl mb-4 md:mb-6"
          style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
        >
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {cards.map((card, index) => {
          if (card.variant === "secondary") {
            // Dark card with button
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 text-white"
              >
                <div className="p-8 md:p-10 flex flex-col justify-center h-full min-h-[520px] md:min-h-[580px]">
                  <div className="space-y-6">
                    <p className="text-xl md:text-2xl leading-relaxed">
                      {card.description}
                    </p>
                    {card.button && (
                      <Link
                        href={card.button.href}
                        target={card.button.target || "_self"}
                        className="bg-white text-black px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl w-full font-semibold text-center block"
                        style={{ fontFamily: "'Rethink Sans', sans-serif", fontWeight: 600 }}
                      >
                        {card.button.text}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          } else {
            // Primary card with image
            return (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80 md:h-96 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  {card.image ? (
                    <StrapiImage
                      url={card.image.url}
                      alternativeText={card.image.alternativeText || card.description}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-100 to-gray-200" />
                  )}
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          }
        })}
      </div>
    </section>
  );
}

