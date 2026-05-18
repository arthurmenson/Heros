"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export type CheckEligibilityCTAProps = {
  /** Display text — usually "Check Eligibility — 60 sec" per Figma 8200:414. */
  label: string;
  /** Destination URL — typically the intake quiz. */
  href: string;
  /** Optional viewport-margin override for the rainbow gradient sweep. */
};

/**
 * "Check Eligibility — 60 sec" gradient CTA — Figma 8200:411.
 *
 * Rainbow gradient border (peach → pink → magenta → blue → green) with
 * white pill inside. The border doubles as a subtle ambient gradient
 * sweep via Framer Motion (slowly slides x to give the "energy" vibe
 * without being distracting).
 *
 * Reusable wherever the page needs this CTA (Figma uses it once above
 * the Insurance Check section; potentially again on desktop).
 */
export default function CheckEligibilityCTA({
  label,
  href,
}: CheckEligibilityCTAProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-section="check-eligibility-cta"
      className="group relative my-4 block w-full overflow-hidden rounded-full"
      aria-label={label}
    >
      {/* Animated gradient border — Framer slowly slides the gradient x */}
      <motion.div
        aria-hidden
        initial={{ backgroundPosition: "0% 50%" }}
        animate={{ backgroundPosition: "100% 50%" }}
        transition={{
          duration: 8,
          ease: "linear",
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute inset-0 rounded-full"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #C7E9AB 0%, #90DCF7 14%, #84A9FA 28%, #FBEB6F 42%, #FBA69E 56%, #FDD4A3 70%, #FB6FEC 84%, #84A9FA 100%)",
          backgroundSize: "200% 200%",
        }}
      />
      {/* White pill inset — Figma 8200:413 has 3.91% v / 0.94% h inset */}
      <div className="relative m-[2px] flex h-[47px] items-center justify-center rounded-full bg-white">
        <span className="font-jakarta text-[15.375px] leading-[17.6px] font-bold text-[rgba(26,26,26,0.8)]">
          {label}
        </span>
      </div>
    </Link>
  );
}
