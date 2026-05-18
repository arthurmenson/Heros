"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type TrustStripItem = {
  icon: { src: string; alt: string; width?: number; height?: number };
  heading: string;
  subhead: string;
};

export type TrustStripProps = {
  items: ReadonlyArray<TrustStripItem>;
};

/**
 * Trust Strip — Figma 8618:672. Full-bleed band below the hero photo
 * (or above pricing on the v6 flow). Two columns separated by a 20px
 * vertical hairline divider. Each column has icon + 2-line text.
 *
 *   col 1: icon (33x24)  | heading 10/13 SemiBold  | subhead 8/10 Medium
 *   col 2: icon (24x24)  | heading 10/13 SemiBold  | subhead 8/10 Medium
 *
 * Background #F9F9F9. Sits between Hero and Pricing on mobile.
 */
export default function TrustStrip({ items }: TrustStripProps) {
  return (
    <motion.section
      data-section="trust-strip"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35 }}
      aria-label="Trust signals"
      className="flex w-full items-center justify-center gap-0 bg-[#F9F9F9] px-5 py-3.5 md:gap-12 md:py-6"
    >
      {items.map((item, i) => (
        <div key={item.heading} className="flex flex-1 items-center gap-3">
          {i > 0 && (
            <div
              aria-hidden
              className="bg-heros-divider mx-2 h-5 w-px self-center"
            />
          )}
          <div className="flex shrink-0 items-center justify-center">
            <Image
              src={item.icon.src}
              alt={item.icon.alt}
              width={item.icon.width ?? 33}
              height={item.icon.height ?? 24}
              className="h-auto w-auto"
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="m-0 font-jakarta text-[10px] leading-[13px] font-semibold text-heros-body md:text-sm md:leading-5">
              {item.heading}
            </p>
            <p className="m-0 mt-0.5 font-jakarta text-[8px] leading-[10px] font-medium text-[#666] md:text-xs md:leading-4">
              {item.subhead}
            </p>
          </div>
        </div>
      ))}
    </motion.section>
  );
}
