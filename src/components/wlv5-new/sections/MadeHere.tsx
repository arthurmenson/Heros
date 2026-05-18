"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, FileCheck2, Star } from "lucide-react";

export type MadeHereProps = {
  /** "Made here. Trusted here." Plus Jakarta SemiBold 28/35. Figma 8618:721 */
  headline: string;
  /** Body copy below the headline. Plus Jakarta 14/23. Figma 8618:722 */
  body: string;
  /** "Pharmacy Network" label in the map card top-left. */
  networkLabel: string;
  /** "Active in 46 States" label in the map card top-right. */
  networkValue: string;
  /** US pharmacy network map image (Figma 8618:724) */
  mapImage: { src: string; alt: string };
  /** 3 credential pills shown below the map inside the same card.
   *  Each renders an icon + label. */
  credentials: ReadonlyArray<{
    icon?: { src: string; alt: string };
    label: string;
  }>;
  /** Feature checkmark list below the card. */
  features: ReadonlyArray<string>;
};

/**
 * Made Here — Figma 8618:719 + 8618:723.
 *
 * Heading + body, then a card with:
 *   - Pharmacy Network / Active in 46 States labels on top
 *   - Map image
 *   - 3 credential pills (503A LICENSED, FDA-REGISTERED, USP <797>)
 * Followed by 3 checkmark features below the card.
 *
 * Credential icons use lucide-react (ShieldCheck, FileCheck2, Star)
 * which approximate the original Figma icons closely enough at this
 * scale.
 */
export default function MadeHere({
  headline,
  body,
  networkLabel,
  networkValue,
  mapImage,
  credentials,
  features,
}: MadeHereProps) {
  // Map credential index → icon. Figma uses 3 distinct icons; we fall
  // back to a generic ShieldCheck if a 4th is ever added.
  const credentialIcons = [ShieldCheck, FileCheck2, Star];

  return (
    <motion.section
      data-section="made-here"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      aria-label="Made in the U.S."
      className="w-full px-4 py-8 md:px-10 md:py-16 lg:px-16"
    >
      {/* Heading + body */}
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 md:gap-6">
        <h2 className="m-0 text-center font-jakarta text-[28px] leading-[35px] font-semibold text-heros-body md:text-[40px] md:leading-[48px]">
          {headline}
        </h2>
        <p className="m-0 text-center font-jakarta text-sm leading-[23px] font-normal tracking-[-0.01em] text-heros-body md:text-base md:leading-7">
          {body}
        </p>
      </div>

      {/* Map + credentials card */}
      <div className="mx-auto mt-6 max-w-[860px] overflow-hidden rounded-3xl border border-heros-border-soft bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07),0_1px_4px_rgba(0,0,0,0.04)] md:mt-10">
        {/* Top labels row */}
        <div className="flex items-center justify-between px-5 pt-4">
          <span className="font-jakarta text-[10px] leading-[13px] font-medium tracking-[-0.01em] text-heros-body">
            {networkLabel}
          </span>
          <span className="font-jakarta text-[10px] leading-[13px] font-medium tracking-[-0.01em] text-heros-body">
            {networkValue}
          </span>
        </div>

        {/* Map */}
        <div className="relative mt-2 h-[205px] w-full overflow-hidden md:h-[340px] lg:h-[400px]">
          <Image
            src={mapImage.src}
            alt={mapImage.alt}
            width={774}
            height={410}
            sizes="(max-width: 767px) 100vw, 774px"
            className="block h-full w-full object-cover"
          />
        </div>

        {/* Credentials row — 3 columns separated by vertical dividers */}
        <div
          aria-hidden="false"
          className="grid grid-cols-3 border-t border-heros-divider bg-white/50"
        >
          {credentials.slice(0, 3).map((c, i) => {
            const Icon = credentialIcons[i] ?? CheckCircle2;
            return (
              <div
                key={c.label}
                className={`flex flex-col items-center gap-2.5 px-2 py-5 ${
                  i > 0 ? "border-l border-heros-divider" : ""
                }`}
              >
                <span className="flex h-[33px] w-[33px] items-center justify-center rounded-full bg-[#F6F4EF]">
                  <Icon
                    className="h-4 w-4 stroke-[1.5] text-[#141B34]"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-center font-jakarta text-[10px] leading-[13px] font-medium text-heros-azure-11">
                  {c.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature checkmark list below the card */}
      <ul className="mx-auto m-0 mt-5 flex max-w-[640px] list-none flex-col gap-3 p-0 md:mt-8 md:grid md:max-w-[860px] md:grid-cols-3 md:gap-6">
        {features.map((f) => (
          <motion.li
            key={f}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-[7px] font-jakarta text-xs leading-[15px] font-medium tracking-[-0.01em] text-heros-body"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-heros-cream-pill">
              <CheckCircle2
                className="h-3 w-3 stroke-[3] text-heros-body"
                aria-hidden="true"
              />
            </span>
            {f}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
