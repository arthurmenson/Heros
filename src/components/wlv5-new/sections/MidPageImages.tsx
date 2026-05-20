"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type MidPageImageAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type MidPageImagesProps = {
  /** Top image — Figma 8863:469 / image 39 (331×444, topmost) */
  imageOne: MidPageImageAsset;
  /** Middle image — Figma 8776:297 / image 37 (331×260) */
  imageTwo: MidPageImageAsset;
  /** Bottom image — Figma 8776:300 / image 38 (330×328) */
  imageThree: MidPageImageAsset;
};

/**
 * Mid-page editorial images — Three stacked rounded-22 photos that sit
 * between MadeHere (ends y=4215) and CustomerSays (starts y=5392) in the
 * mobile Figma frame 8200:271.
 *
 * Exact Figma positions (frame-relative):
 *   • image 39 (8863:469) — x=6  y=4251 w=331 h=444  (top=36 from MadeHere)
 *   • image 37 (8776:297) — x=14 y=4740 w=331 h=260  (gap=45 from image 39)
 *   • image 38 (8776:300) — x=19 y=5023 w=330 h=328  (gap=23 from image 37)
 *   • CustomerSays               y=5392             (gap=41 from image 38)
 *
 * Per design lock: stacked vertically, centered, exact aspect ratios.
 * No grid layout — Figma is mobile-only spec, single column.
 *
 * image 39 has a Figma-specific 0.05% top / 94.95% height inset on the
 * inner photo (frame is slightly taller than the inner image). Replicated
 * here so the bottom of the frame shows a thin background strip exactly
 * as designed.
 */
export default function MidPageImages({
  imageOne,
  imageTwo,
  imageThree,
}: MidPageImagesProps) {
  return (
    <section
      data-section="mid-page-images"
      aria-label="Lifestyle"
      className="flex w-full flex-col items-center"
      style={{
        paddingTop: 36,
        paddingBottom: 41,
        paddingInline: "clamp(16px, 4vw, 24px)",
      }}
    >
      {/* image 39 — 8863:469 — topmost, 331×444, 94.95% inner inset */}
      <motion.div
        data-figma-node="8863:469"
        data-name="image 39"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[22px]"
        style={{
          width: "100%",
          maxWidth: 331,
          aspectRatio: "331 / 444",
        }}
      >
        <div
          className="absolute left-0 w-full"
          style={{ top: "0.05%", height: "94.95%" }}
        >
          <Image
            src={imageOne.src}
            alt={imageOne.alt}
            fill
            sizes="(max-width: 767px) 92vw, 331px"
            className="object-cover"
            priority={false}
          />
        </div>
      </motion.div>

      {/* image 37 — 8776:297 — middle, 331×260, full object-cover */}
      <motion.div
        data-figma-node="8776:297"
        data-name="image 37"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: 0.08 }}
        className="relative overflow-hidden rounded-[22px]"
        style={{
          marginTop: 45,
          width: "100%",
          maxWidth: 331,
          aspectRatio: "331 / 260",
        }}
      >
        <Image
          src={imageTwo.src}
          alt={imageTwo.alt}
          fill
          sizes="(max-width: 767px) 92vw, 331px"
          className="object-cover"
          priority={false}
        />
      </motion.div>

      {/* image 38 — 8776:300 — bottom, 330×328, full object-cover */}
      <motion.div
        data-figma-node="8776:300"
        data-name="image 38"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="relative overflow-hidden rounded-[22px]"
        style={{
          marginTop: 23,
          width: "100%",
          maxWidth: 330,
          aspectRatio: "330 / 328",
        }}
      >
        <Image
          src={imageThree.src}
          alt={imageThree.alt}
          fill
          sizes="(max-width: 767px) 92vw, 330px"
          className="object-cover"
          priority={false}
        />
      </motion.div>
    </section>
  );
}
