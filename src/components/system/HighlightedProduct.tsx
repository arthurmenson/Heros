"use client";

import { motion } from "framer-motion";
import { ButtonLink, Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import Link from "next/link";
import { headerContainer, headerItem } from "@/lib/motions";

interface ProductCard {
  image?: ImageType;
  title: string;
  priceLabel: string;
  price: string;
  button: ButtonLink;
}

export interface HighlightedProductProps {
  title?: string;
  productCard?: ProductCard;
  featuredImage?: ImageType;
  disclaimer?: string;
}

export default function HighlightedProduct({
  title,
  productCard,
  featuredImage,
  disclaimer,
}: HighlightedProductProps = {}) {
  return (
    <div className="mt-20 w-full">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold px-5 md:px-10 leading-tight"
          variants={headerItem}
        >
          {title}
        </motion.h2>
      </motion.div>

      <div className="w-full mt-10">
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 md:gap-4 w-full">
          {/* ============== CARD 1 — 30% (col-span-3) ============== */}

          {productCard && (
            <div className="relative w-full col-span-1 md:col-span-3 bg-[#F8F3ED] h-[410px] md:h-[460px] lg:h-full overflow-hidden rounded-3xl">
              {productCard.image && (
                <StrapiImage
                  url={productCard.image.url}
                  alternativeText={productCard.title}
                  className="object-cover h-full"
                />
              )}

              <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
                <h2
                  className="text-center text-lg md:text-xl font-bold leading-tight"
                  dangerouslySetInnerHTML={{ __html: productCard.title }}
                ></h2>

                <p className="text-center mt-3 font-medium text-gray-600 text-xs md:text-sm">
                  {productCard.priceLabel}
                  <span className="ml-1 text-red-600 outline p-2 rounded-md font-extrabold">
                    {productCard.price}
                  </span>
                </p>

                {productCard.button && (
                  <Link
                    className="mt-5 bg-black text-white text-xs md:text-sm font-semibold py-2.5 px-4 rounded-full w-fit transition-all hover:opacity-50"
                    href={productCard.button.href}
                  >
                    {productCard.button.text}
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* ============== CARD 2 — 70% (col-span-7) ============== */}

          {featuredImage && (
            <div className="relative w-full col-span-1 md:col-span-7 h-[480px] md:h-[600px] lg:h-[680px] overflow-hidden rounded-3xl">
              <StrapiImage
                url={featuredImage.url}
                alternativeText={title || "Featured Product Image"}
                className="object-cover h-full"
              />
            </div>
          )}
        </div>

        {/* ============================
            DISCLAIMER — full width on mobile,
            BUT matches image 2 width on desktop
        ============================ */}
        <div className="flex justify-center md:justify-end">
          <p className="mt-5 text-center md:text-center text-[11px] md:text-xs text-gray-500 px-3 leading-relaxed md:w-[70%]">
            {disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
