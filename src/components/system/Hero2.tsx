"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ButtonLink, Feature, Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { fadePop, slideIn, scaleIn, scaleInText, headerContainer, headerItem, stagger } from "@/lib/motions";

// Re-export for backward compatibility
export { fadePop, slideIn, scaleIn, scaleInText };

export const MotionImage = motion(StrapiImage);

export interface Hero2Props {
  title?: string;
  features?: Feature[];
  disclaimer?: string;
  clinicalNote?: string;
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  mobileImage?: ImageType;
  desktopImage?: ImageType;
}

export default function Hero2({
  title,
  features,
  disclaimer,
  clinicalNote,
  primaryButton,
  secondaryButton,
  mobileImage,
  desktopImage,
}: Hero2Props) {
  return (
    <div className="w-full mt-10 mb-20">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row gap-5 md:gap-10 w-full px-2"
      >
        {/* Left Content */}
        <div className="flex-1">
          {title && (
            <motion.h2
              className="text-3xl md:text-4xl xl:text-6xl font-semibold md:font-extrabold leading-tight mt-4"
              variants={headerItem}
            >
              {title}
            </motion.h2>
          )}

          {features && features.length > 0 && (
            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-6 mb-5 space-y-3"
            >
              {features.map((t, i) => (
                <motion.li
                  key={i}
                  variants={fadePop}
                  className="flex items-center gap-2 text-sm md:text-base opacity-100"
                >
                  {t.icon && (
                    <StrapiImage
                      url={t.icon.url}
                      alternativeText="icon"
                    />
                  )}
                  {t.text}
                </motion.li>
              ))}
            </motion.ul>
          )}

          {disclaimer && (
            <motion.div
              className="text-sm md:text-base opacity-60 mt-4"
              variants={headerItem}
            >
              {disclaimer}
            </motion.div>
          )}

          {primaryButton && secondaryButton && (
            <motion.div
              className="flex flex-wrap gap-3 mt-5 mb-5"
              variants={headerItem}
            >
              <Link
                className="flex items-center gap-2 bg-black text-white text-sm md:text-base px-4 py-3 rounded-full outline hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                target={primaryButton.target || "_blank"}
                href={primaryButton.href}
              >
                {primaryButton.text}
              </Link>

              <Link
                className="flex items-center gap-2 text-black text-sm md:text-base px-4 py-3 rounded-full transition-transform duration-200 hover:-translate-y-0.5 outline"
                target={secondaryButton.target || "_blank"}
                href={secondaryButton.href}
              >
                {secondaryButton.text}
              </Link>
            </motion.div>
          )}

          {clinicalNote && (
            <motion.div
              className="text-xs md:text-sm opacity-60 mt-2"
              variants={headerItem}
            >
              {clinicalNote}
            </motion.div>
          )}
        </div>

        {/* Right Content */}
        {(mobileImage || desktopImage) && (
          <motion.div variants={fadePop} className="flex justify-center md:items-start md:w-1/2">
            <MotionImage
              url={(desktopImage || mobileImage)?.url}
              alternativeText={(desktopImage || mobileImage)?.alternativeText}
              className="w-full sm:w-[360px] md:w-[420px] lg:w-[480px] rounded-xl max-w-full h-auto object-cover"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
