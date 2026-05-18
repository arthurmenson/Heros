"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type MidPageImagesProps = {
  /** Top image — Figma 8776:297 (331×260) */
  imageOne: { src: string; alt: string; width?: number; height?: number };
  /** Bottom image — Figma 8776:300 (330×328) */
  imageTwo: { src: string; alt: string; width?: number; height?: number };
};

/**
 * Mid-page editorial images — Figma 8776:297 + 8776:300
 * (WLV5-V6-IMAGE-37-38). Two stacked rounded-22px photos that sit
 * between MadeHere and the MedicalTeam carousel as brand/editorial
 * breathers (no copy).
 */
export default function MidPageImages({
  imageOne,
  imageTwo,
}: MidPageImagesProps) {
  return (
    <section
      data-section="mid-page-images"
      aria-label="Lifestyle"
      className="flex w-full flex-col gap-3.5 px-4 py-6 md:grid md:grid-cols-2 md:gap-6 md:px-10 md:py-12 lg:px-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden rounded-[22px]"
      >
        <Image
          src={imageOne.src}
          alt={imageOne.alt}
          width={imageOne.width ?? 662}
          height={imageOne.height ?? 520}
          sizes="(max-width: 767px) 92vw, 331px"
          className="block h-auto w-full object-cover"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="overflow-hidden rounded-[22px]"
      >
        <Image
          src={imageTwo.src}
          alt={imageTwo.alt}
          width={imageTwo.width ?? 660}
          height={imageTwo.height ?? 656}
          sizes="(max-width: 767px) 92vw, 330px"
          className="block h-auto w-full object-cover"
        />
      </motion.div>
    </section>
  );
}
