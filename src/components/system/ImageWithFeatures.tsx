"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { StrapiImage } from "./StrapiImage";
import type { Image as ImageType } from "@/types";
import { fade, headerContainer, headerItem } from "@/lib/motions";

export const MotionImage = motion(StrapiImage);

export interface FeatureItem {
  text: string;
  more: string;
  image?: ImageType;
  icon?: ImageType;
}

export interface ImageWithFeaturesProps {
  title?: string;
  description?: string;
  disclaimer?: string;
  features?: FeatureItem[];
  fallbackImage?: ImageType; // Fallback image if features don't have images
  initialActiveFeature?: number;
}

const defaultProps: ImageWithFeaturesProps = {
  title: "Why you need a skin <br /> care product",
  description:
    "Hero's formula gives your skin essential hydration, protection, and renewal—preventing aging, repairing damage, and keeping your complexion healthy and glowing every day.",
  features: [
    {
      text: "Deep hydration",
      more: "Provides long-lasting moisture with hyaluronic acid for soft, supple skin.",
    },
    {
      text: "Antioxidant protection",
      more: "Shields skin from environmental damage with vitamin C and E, preventing premature aging and maintaining healthy radiance.",
    },
    {
      text: "Tone & texture refinement.",
      more: "Smooths rough patches and evens skin tone with gentle exfoliating acids for a refined, luminous complexion.",
    },
    {
      text: "Rapid recovery",
      more: "Accelerates healing and renewal with peptides and growth factors, helping skin bounce back from daily stress faster.",
    },
  ],
  initialActiveFeature: 0,
};

export default function ImageWithFeatures(props: ImageWithFeaturesProps = {}) {
  const {
    title = defaultProps.title,
    description = defaultProps.description,
    features = defaultProps.features!,
    fallbackImage = defaultProps.fallbackImage!,
    initialActiveFeature = defaultProps.initialActiveFeature!,
  } = props;

  const [activeFeature, setActiveFeature] = useState(initialActiveFeature);

  return (
    <div className="image-with-features w-full mt-10 md:mt-32 mb-10 md:mb-28 space-y-16 md:space-y-28">
      {/* ================= TITLE ================= */}
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="px-4"
      >
        {title && (
          <motion.h2
            className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight"
            dangerouslySetInnerHTML={{ __html: title }}
            variants={headerItem}
          ></motion.h2>
        )}

        {description && (
          <motion.p
            className="font-medium mt-4 md:mt-5 text-sm md:text-base text-center mb-3 text-gray-500 max-w-xl mx-auto"
            variants={headerItem}
          >
            {description}
          </motion.p>
        )}
      </motion.div>

      {/* =============== SECTION 1 — FEATURES + IMAGE =============== */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-start px-4 md:px-0">
        {/* FEATURES */}
        <div className="space-y-3 md:space-y-4 order-1 md:order-2">
          {features.map((f, i) => {
            const isActive = i === activeFeature;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setActiveFeature(i)}
                className={[
                  "w-full text-left flex gap-3 md:gap-4 border-b-2 px-2 py-3 md:px-5 md:py-4 transition-all cursor-pointer",
                  isActive
                    ? "border-black opacity-100 items-start"
                    : "border-gray-200 opacity-50 hover:opacity-80 items-center",
                ].join(" ")}
              >
                {f.icon ? (
                  <StrapiImage url={f.icon.url} alternativeText={f.text} />
                ) : (
                  <span className="shrink-0 mt-1 w-6 h-6 md:w-10 md:h-10 bg-[#FDE0C1] rounded-full flex items-center justify-center font-semibold text-xs md:text-sm">
                    {i + 1}
                  </span>
                )}

                <div>
                  <p className="font-bold text-sm md:text-xl leading-relaxed">
                    {f.text}
                  </p>

                  {isActive && (
                    <div
                      key={i}
                      className="font-normal text-sm md:text-xl leading-relaxed mt-3"
                    >
                      {f.more}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* IMAGE */}
        {(features[activeFeature]?.image || fallbackImage) && (
          <div className="order-2 md:order-1">
            <div>
              <MotionImage
                key={activeFeature}
                url={
                  features[activeFeature]?.image?.url ||
                  fallbackImage?.url ||
                  ""
                }
                alternativeText={
                  features[activeFeature]?.image?.alternativeText ||
                  fallbackImage?.alternativeText ||
                  ""
                }
                className="w-full h-auto rounded-2xl"
                variants={fade}
                initial="hidden"
                animate="show"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
