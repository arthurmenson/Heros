"use client";

import { motion } from "framer-motion";

export type LovedByThousandsProps = {
  label: string;
};

/**
 * Loved by thousands — Figma 8782:193 (WLV5-V6-LOVED-BY-THOUSANDS).
 *
 * Single line of Plus Jakarta Sans Medium 14px, color #32231D,
 * letter-spacing -0.14px, centered. Sits between TrustStrip and Pricing
 * as a low-key social proof beat.
 */
export default function LovedByThousands({ label }: LovedByThousandsProps) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.3 }}
      data-section="loved-by-thousands"
      className="m-0 px-5 pt-6 pb-1.5 text-center font-jakarta text-sm leading-[18px] font-medium tracking-[-0.14px] text-heros-body md:pt-8 md:pb-2 md:text-base md:leading-[22px]"
    >
      {label}
    </motion.p>
  );
}
