"use client";

import { motion } from "framer-motion";

export type PhysiciansHeadingProps = {
  /** "Care from board-certified U.S. physicians." per Figma 8200:327 */
  label: string;
};

/**
 * Section heading between CustomerSays and the MedicalTeam carousel.
 * Figma 8200:326 / 8200:327 — Fraunces SemiBold 24/32 centered,
 * color #1A1A1A.
 */
export default function PhysiciansHeading({ label }: PhysiciansHeadingProps) {
  return (
    <motion.section
      data-section="physicians-heading"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      aria-label="Medical team"
      className="w-full px-5 py-4 md:py-8"
    >
      <h2 className="m-0 text-center font-fraunces text-2xl leading-8 font-semibold text-[#1A1A1A] md:text-[36px] md:leading-[44px] lg:text-[44px] lg:leading-[52px]">
        {label}
      </h2>
    </motion.section>
  );
}
