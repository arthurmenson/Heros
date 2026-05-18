"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type ComplianceBadgesProps = {
  /** Left badge — Board-Certified Physicians (127×35 in Figma 8731:511) */
  boardCert: { src: string; alt: string };
  /** Right badge — HIPAA Compliant (103×44 in Figma 8731:513) */
  hipaa: { src: string; alt: string };
};

/**
 * Compliance badges row — Figma 8731:510 (WLV5-V6-COMPLIANCE-BADGES).
 *
 * Board-Cert + HIPAA badges side by side, opacity 0.9. Below the
 * MedicalTeam carousel, above FAQ.
 */
export default function ComplianceBadges({
  boardCert,
  hipaa,
}: ComplianceBadgesProps) {
  return (
    <motion.section
      data-section="compliance-badges"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      aria-label="Compliance certifications"
      className="mx-auto flex w-full max-w-[400px] items-center justify-between gap-6 px-8 py-8 md:max-w-[600px] md:gap-12 md:py-12"
    >
      <div className="flex items-center opacity-90">
        <Image
          src={boardCert.src}
          alt={boardCert.alt}
          width={127}
          height={35}
          className="block h-auto w-[127px]"
        />
      </div>
      <div className="flex items-center opacity-90">
        <Image
          src={hipaa.src}
          alt={hipaa.alt}
          width={103}
          height={44}
          className="block h-auto w-[103px]"
        />
      </div>
    </motion.section>
  );
}
