"use client";

import { motion } from "framer-motion";
import type { ButtonLink, Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import Link from "next/link";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface FeatureColumnProps {
  image?: ImageType;
  topImage?: ImageType;
  bottomImage?: ImageType;
  title?: string;
  priceLabel?: string;
  price?: string;
  button?: ButtonLink;
  bottomLabel?: string;
}

export interface HighlightedFeaturesProps {
  mainHeading?: string;
  column1?: FeatureColumnProps;
  column2?: FeatureColumnProps;
  column3?: FeatureColumnProps;
}

const defaultProps: HighlightedFeaturesProps = {
  mainHeading: "Transform your skin with <br /> personalized dermatology",
  column1: {
    image: {
      url: "/skincare1.jpg",
      alternativeText: "skincare",
    },
    title: "Custom Skincare <br /> Formula",
    priceLabel: "Starting at",
    price: "$159",
    button: {text: "Start Comprehensive Assessment", href: "/"},
    bottomLabel: "Achieve healthy, radiant skin with professional guidance."
  },
  column2: {
    image: {
      url: "/skincare2.jpg",
      alternativeText: "skincare portrait",
    },
  },
  column3: {
    topImage: {
      url: "/skincare3.jpg",
      alternativeText: "skincare drop",
    },
    bottomImage: {
      url: "/skincare4.jpg",
      alternativeText: "skincare bottle",
    },
  },
};

function FeatureColumn(props: FeatureColumnProps) {
  const {image, topImage, bottomImage, title, priceLabel, price, button, bottomLabel} = props;

  let buttonClassname = "";
  if (button) {
    switch (button.variant) {
      case "primary":
        buttonClassname =
          "mt-4 bg-black mx-auto text-white text-xs md:text-sm font-semibold py-2.5 px-4 rounded-full w-fit shadow cursor-pointer hover:bg-[rgba(10,10,10,0.6)] transition-all";
        break;
      case "secondary":
        buttonClassname =
          "mt-4 flex items-center gap-2 text-black text-sm md:text-sm px-4 py-3 rounded-full transition-transform duration-200 hover:-translate-y-0.5 outline";
        break;
    }
  }

  // Handle stacked images (topImage and bottomImage)
  if (topImage && bottomImage) {
    return (
      <div className="relative h-full flex md:flex-col gap-5">
        <div className="w-full rounded-3xl overflow-hidden max-h-[270px]">
          <StrapiImage
            url={topImage.url}
            alternativeText={topImage.alternativeText}
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        <div className="w-full rounded-3xl overflow-hidden max-h-[270px]">
          <StrapiImage
            url={bottomImage.url}
            alternativeText={bottomImage.alternativeText}
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        {/* Bottom floating label */}
        {bottomLabel && (
          <div
            className="absolute bottom-4 w-full mx-auto bg-white rounded-xl py-2 px-4 shadow-md text-sm md:text-base font-medium max-w-[90%]"
            style={{ left: "50%", transform: "translateX(-50%)" }}
            dangerouslySetInnerHTML={{ __html: bottomLabel }}
          />
        )}
      </div>
    );
  }

  // Handle single image
  if (image) {
    return (
      <div className="relative h-full w-full rounded-3xl overflow-hidden bg-gray-100 max-h-[560px]">
        {/* Base image */}
        <StrapiImage
          url={image.url}
          alternativeText={image.alternativeText}
          className="w-full h-full object-cover rounded-3xl"
        />

        {/* OVERLAY TEXT CONTENT - Only show if there's content */}
        {(title || priceLabel || price || button || bottomLabel) && (
          <>
            <div className="absolute inset-0 flex flex-col justify-start px-6 pt-8 pb-4 bg-linear-to-b from-black/10 to-black/5">
              {/* TITLE */}
              {title && (
                <h3
                  className={`text-xl md:text-2xl font-bold text-black leading-tight text-center ${!bottomLabel ? 'mt-auto' : 'mt-10'}`}
                  dangerouslySetInnerHTML={{ __html: title }}
                />
              )}

              {/* PRICE — BIG + OUTLINED */}
              {(priceLabel || price) && (
                <div className="mt-3 flex justify-center gap-3 text-sm items-center">
                  {priceLabel}
                  {price && (
                    <div className="border border-red-600 text-red-600 font-extrabold text-lg md:text-xl px-3 py-1 rounded-lg">
                      {price}
                    </div>
                  )}
                </div>
              )}

              {/* BUTTON */}
              {button && (
                <Link
                  href={button.href}
                  target={button.target || "_blank"}
                  className={buttonClassname}
                >
                  {button.text}
                </Link>
              )}
            </div>

            {/* Bottom floating label */}
            {bottomLabel && (
              <div
                className="absolute bottom-4 w-full mx-auto bg-white rounded-xl py-2 px-4 shadow-md text-sm md:text-base font-medium max-w-[90%]"
                style={{ left: "50%", transform: "translateX(-50%)" }}
                dangerouslySetInnerHTML={{ __html: bottomLabel }}
              />
            )}
          </>
        )}
      </div>
    );
  }

  return null;
}

export default function HighlightedFeatures(props: HighlightedFeaturesProps = {}) {
  const {
    mainHeading = defaultProps.mainHeading,
    column1 = defaultProps.column1,
    column2 = defaultProps.column2,
    column3 = defaultProps.column3,
  } = props;

  return (
    <div className="w-full mt-25 mb-20">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight"
          dangerouslySetInnerHTML={{ __html: mainHeading }}
          variants={headerItem}
        />
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10"
      >
        {/* ====================== COLUMN 1 — BIG OVERLAY CARD ====================== */}
        <motion.div variants={fadePop}>
          <FeatureColumn {...column1} />
        </motion.div>

        {/* ====================== COLUMN 2 — TALL PORTRAIT ====================== */}
        <motion.div variants={fadePop}>
          <FeatureColumn {...column2} />
        </motion.div>

        {/* ====================== COLUMN 3 — 2 STACKED IMAGES ====================== */}
        <motion.div variants={fadePop}>
          <FeatureColumn {...column3} />
        </motion.div>
      </motion.div>
    </div>
  );
}