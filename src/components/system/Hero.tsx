"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ButtonLink, Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { headerContainer, headerItem, fadePop } from "@/lib/motions";

export interface HeroProps {
  title?: string;
  description?: string;
  disclaimer?: string;
  button?: ButtonLink;
  variant: "primary" | "secondary";
  mobileImage?: ImageType;
  desktopImage?: ImageType;
}

const defaultProps: HeroProps = {
  title: "Skin Care",
  description:
    "Personalized treatments for wrinkles, acne, dark spots, and more—provided in partnership with the clinical expertise of Apostrophe.",
  disclaimer:
    "Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. Compounded drugs are not FDA-approved, and the FDA does not verify their safety, effectiveness, or quality.",
  button: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Start Comprehensive Assessment",
    target: "_blank",
  },
  variant: "primary",
};

export const MotionImage = motion(StrapiImage);

export default function Hero({
  title = defaultProps.title,
  description = defaultProps.description,
  disclaimer = defaultProps.disclaimer,
  button = defaultProps.button,
  variant = defaultProps.variant,
  mobileImage = defaultProps.mobileImage,
  desktopImage = defaultProps.desktopImage,
}: HeroProps = defaultProps) {
  return (
    <div
      className={`w-full mt-10 mb-20 ${
        variant === "secondary" ? "bg-[#F6F6F6] p-8 rounded-2xl" : ""
      }`}
    >
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row gap-6 px-2"
      >
        {/* Text Content */}
        <div className="flex-1">
          {title && (
            <motion.h2
              className="text-3xl lg:text-5xl xl:text-7xl font-semibold md:font-extrabold leading-tight"
              variants={headerItem}
            >
              {title}
            </motion.h2>
          )}

          {description && (
            <motion.p
              className="font-bold mt-5 text-sm md:text-lg mb-3 md:mb-5 opacity-90 w-[85%]"
              variants={headerItem}
            >
              {description}
            </motion.p>
          )}

          {disclaimer && (
            <motion.p
              className="mt-5 text-sm md:font-medium opacity-60 mb-3 md:mb-5 w-[85%]"
              variants={headerItem}
            >
              {disclaimer}
            </motion.p>
          )}

          {button && (
            <motion.div variants={headerItem} className="mt-5 md:mt-6 flex">
              <Link
                href={button.href}
                target={button.target || "_blank"}
                className="flex items-center gap-2 bg-[#3b1d14] lg:bg-black text-gray-100 px-5 py-3 text-sm rounded-full font-bold transition-colors hover:bg-[#E6B591]"
              >
                {button.text}
              </Link>
            </motion.div>
          )}
        </div>

        {/* Image Content */}
        {(mobileImage || desktopImage) && (
          <motion.div
            variants={fadePop}
            className="flex justify-center items-center md:items-start"
          >
            <MotionImage
              url={(desktopImage || mobileImage)?.url}
              alternativeText={(desktopImage || mobileImage)?.alternativeText}
              className="w-full sm:w-[360px] md:w-[420px] lg:w-[480px] xl:w-[550px] max-w-full h-auto"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
