"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type WhyGLP1Props = {
  /** Plus Jakarta SemiBold 28/35 headline (Figma 8200:448) */
  headline: string;
  /** Plus Jakarta Regular 16/23 subhead (Figma 8200:449) */
  subhead: string;
  /** Center "mechanism diagram" image (Figma 8200:452) */
  centerImage: { src: string; alt: string };
  /** Four orbiting mechanism labels. Figma renders them in a circular
   *  layout connected by dashed curves; we render a card-grid for
   *  legibility on mobile while keeping the same visual references. */
  mechanisms: ReadonlyArray<{ label: string }>;
  /** Tinted info pill at the bottom — Figma 8200:454 */
  disclaimer?: string;
};

/**
 * Why GLP-1 Helps With Weight Loss — Figma 8200:446.
 *
 * Figma's design has 4 mechanism cards orbiting a center vial image,
 * connected by dashed curved arrows. Replicating the dashed curves
 * pixel-perfect is brittle on mobile (the arrows rely on absolute
 * positioning + rotation matrices that don't survive viewport
 * resizing). The mobile-first version below preserves the visual
 * vibe — center vial with 4 mechanism pills arranged 2-up, 2-down
 * around it — while staying robust at any width.
 *
 * Animation: each mechanism pill fades up in stagger after the center
 * image appears.
 */
export default function WhyGLP1({
  headline,
  subhead,
  centerImage,
  mechanisms,
  disclaimer,
}: WhyGLP1Props) {
  return (
    <motion.section
      data-section="why-glp1"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      aria-label="Why GLP-1 helps with weight loss"
      className="w-full px-4 py-8 md:px-10 md:py-16 lg:px-16"
    >
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 md:gap-6">
        <h2 className="m-0 text-center font-jakarta text-[28px] leading-[35px] font-semibold text-heros-body md:text-[40px] md:leading-[48px] lg:text-[48px] lg:leading-[56px]">
          {headline}
        </h2>
        <p className="m-0 text-center font-jakarta text-base leading-[23px] font-normal tracking-[-0.01em] text-heros-body md:text-lg md:leading-7">
          {subhead}
        </p>
      </div>

      {/* Mechanism diagram — card with center image + 4 mechanism pills */}
      <div className="mx-auto mt-8 max-w-[640px] overflow-hidden rounded-3xl border border-heros-border-soft bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07),0_1px_4px_rgba(0,0,0,0.04)] md:mt-12 md:max-w-[860px]">
        <div className="relative px-6 pt-6 pb-4 md:px-10 md:pt-10 md:pb-6">
          {/* Center image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mx-auto h-[280px] w-full max-w-[300px] overflow-hidden md:h-[400px] md:max-w-[480px]"
          >
            <Image
              src={centerImage.src}
              alt={centerImage.alt}
              width={688}
              height={982}
              sizes="(max-width: 767px) 300px, 344px"
              className="block h-full w-full object-contain"
            />
          </motion.div>

          {/* 4 mechanism pills — 2x2 grid */}
          <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-3 p-0 md:mt-6 md:grid-cols-4 md:gap-4">
            {mechanisms.slice(0, 4).map((m, i) => (
              <motion.li
                key={m.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.35,
                  delay: 0.15 + i * 0.08,
                }}
                className="flex items-start gap-2 rounded-2xl bg-heros-bg-tinted px-3 py-3"
              >
                {/* Numbered marker — caramel circle */}
                <span
                  aria-hidden
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9A7C61]"
                >
                  <span className="block h-[14.9px] w-[14.9px] rounded-full bg-gradient-to-b from-[#FFF9EF] to-[#EDD9B7]" />
                </span>
                <span className="font-jakarta text-sm leading-[21px] font-medium tracking-[-0.01em] text-heros-body">
                  {m.label}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* Bottom disclaimer pill */}
          {disclaimer && (
            <div className="mt-4 flex items-center justify-center rounded-xl bg-[#F6EFE7] px-4 py-2">
              <p className="m-0 text-center font-jakarta text-sm leading-6 font-medium tracking-[-0.01em] text-heros-body">
                {disclaimer}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
