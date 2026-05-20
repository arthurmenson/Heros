"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type BMIProps = {
  /** "BMI 27+? You may qualify." per Figma 8200:372 */
  headline: string;
  /** Two-line subtext below the headline */
  tagline: string;
  /** When true (mobile), render the BMI arc card below the headline. */
  showArc?: boolean;
};

/**
 * BMI eligibility banner — Figma 8200:372 (heading) + 8200:350 (arc card).
 *
 * Mobile variant: heading + tagline, followed by the rounded #FBFBFB
 * card containing the BMI arc chart. The arc is sourced directly from
 * Figma 8200:355 as a single SVG (no inline approximation) so the
 * scale layers + 0/24/33/40+ markers render exactly as designed.
 */
export default function BMI({ headline, tagline, showArc }: BMIProps) {
  return (
    <motion.section
      data-section="bmi"
      data-figma-node="8200:372"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="BMI eligibility"
      className="flex w-full flex-col items-center gap-4 md:gap-6 md:py-8"
      style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
    >
      <h2 className="m-0 max-w-[274px] text-center font-fraunces text-[20px] leading-[24px] font-semibold tracking-[-0.03em] text-black md:max-w-[640px] md:text-[36px] md:leading-[44px]">
        {headline}
      </h2>

      {tagline && (
        <p className="m-0 max-w-[274px] text-center font-jakarta text-sm leading-[20px] font-normal text-heros-secondary md:max-w-[560px] md:text-base md:leading-6">
          {tagline}
        </p>
      )}

      {showArc && (
        <div
          data-figma-node="8200:350"
          className="relative flex h-[165px] w-full max-w-[334px] items-center justify-center rounded-3xl bg-[#FBFBFB] px-8 py-6 md:h-[200px] md:max-w-[480px] lg:h-[240px] lg:max-w-[560px]"
        >
          {/* Figma 8200:355 — exact arc SVG export (256.466×116). */}
          <div className="relative h-[116px] w-[256.466px] md:h-[140px] md:w-[320px] lg:h-[160px] lg:w-[380px]">
            <Image
              src="/wlv5/bmi-arc-chart.svg"
              alt="BMI scale showing 0 to 40+ range"
              fill
              sizes="(max-width: 767px) 256px, 320px"
              className="object-contain"
              priority={false}
            />
          </div>
        </div>
      )}
    </motion.section>
  );
}
