"use client";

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
 * Mobile variant: heading on top (Recoleta SemiBold 20/24 centered),
 * followed by the rounded #FBFBFB card containing the BMI scale arc.
 *
 * The arc itself is an inline SVG approximation of the Figma arc
 * (Background + Teal + Blue layers). It's decorative — the headline
 * carries the meaning.
 */
export default function BMI({ headline, tagline, showArc }: BMIProps) {
  return (
    <motion.section
      data-section="bmi"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="BMI eligibility"
      className="flex w-full flex-col items-center gap-4 px-4 md:gap-6 md:px-10 md:py-8 lg:px-16"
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
        <div className="relative flex h-[165px] w-[334px] items-center justify-center rounded-3xl bg-[#FBFBFB] px-8 py-6 md:h-[200px] md:w-[480px] lg:h-[240px] lg:w-[560px]">
          {/* Inline arc SVG — decorative, simplified from Figma 8200:354 */}
          <svg
            viewBox="0 0 256 116"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[116px] w-[256px]"
            aria-hidden="true"
            role="img"
          >
            {/* Outer arc — caramel/cream background */}
            <path
              d="M 18 100 A 110 110 0 0 1 238 100"
              fill="none"
              stroke="#FFDCA7"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Mid arc — Heros body */}
            <path
              d="M 18 100 A 110 110 0 0 1 158 22"
              fill="none"
              stroke="#9A7C61"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Inner arc — caramel highlight */}
            <path
              d="M 90 32 A 110 110 0 0 1 200 32"
              fill="none"
              stroke="#E6B591"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Scale markers */}
            <text
              x="18"
              y="115"
              textAnchor="middle"
              className="font-rethink"
              fontSize="11"
              fill="#7D7168"
            >
              0
            </text>
            <text
              x="78"
              y="6"
              textAnchor="middle"
              className="font-rethink"
              fontSize="11"
              fill="#7D7168"
            >
              24
            </text>
            <text
              x="200"
              y="6"
              textAnchor="middle"
              className="font-rethink"
              fontSize="11"
              fill="#7D7168"
            >
              33
            </text>
            <text
              x="240"
              y="115"
              textAnchor="middle"
              className="font-rethink"
              fontSize="11"
              fill="#7D7168"
            >
              40+
            </text>
          </svg>
        </div>
      )}
    </motion.section>
  );
}
