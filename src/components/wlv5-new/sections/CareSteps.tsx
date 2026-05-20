"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type CareStep = {
  /** Eyebrow per card — "STEP 01", "STEP 02", "STEP 03" */
  number: string;
  /** Card heading — "Complete your assessment" */
  title: string;
  /** Card body copy — 1-2 sentences explaining the step. */
  description: string;
  /** Step image — phone screenshot / doctor photo / package photo. */
  image: { src: string; alt: string };
};

export type CareStepsProps = {
  /** Small uppercase eyebrow above the section heading — "HOW IT WORKS" */
  eyebrow?: string;
  /** Section heading — first line, regular weight. */
  headingPrimary: string;
  /** Section heading — second line (italic emphasis). Optional. */
  headingEmphasis?: string;
  /** Section subhead under the heading. */
  subhead?: string;
  /** Repeatable step cards. Order is rendered top→bottom. */
  steps: ReadonlyArray<CareStep>;
};

/**
 * Care Steps — "How It Works" 3-step section.
 *
 * Pulled from the Strapi `block.wlv5-care-steps` component (single type
 * `weight-loss-v5`). Section header (eyebrow + heading + subhead),
 * followed by a vertical stack of step cards. Each card has a cream
 * background, the step eyebrow, title, description, and image.
 *
 * Responsive:
 *   • Mobile (<md): card stacks vertically — image on top, text below
 *   • md+ (≥768): card lays out horizontally — text left, image right
 *
 * No fixed pixel widths. Section padding uses clamp() so it breathes on
 * narrow phones and stays comfortable on wide screens.
 */
export default function CareSteps({
  eyebrow,
  headingPrimary,
  headingEmphasis,
  subhead,
  steps,
}: CareStepsProps) {
  return (
    <section
      data-section="care-steps"
      aria-label="How it works"
      className="w-full py-10 md:py-16"
      style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
    >
      {/* Header — eyebrow + heading + subhead, centered. */}
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
        {eyebrow && (
          <p className="m-0 font-rethink text-[11px] font-bold tracking-[0.2em] text-heros-secondary uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="m-0 font-fraunces text-[28px] leading-tight font-semibold text-heros-ink md:text-[36px]">
          {headingPrimary}
          {headingEmphasis && (
            <span className="block font-fraunces font-normal italic text-heros-secondary">
              {headingEmphasis}
            </span>
          )}
        </h2>
        {subhead && (
          <p className="m-0 max-w-[480px] font-jakarta text-base leading-[24px] font-normal text-heros-secondary">
            {subhead}
          </p>
        )}
      </div>

      {/* Step cards — vertical stack, full-bleed within section padding. */}
      <ul className="mx-auto m-0 mt-8 flex w-full max-w-[430px] list-none flex-col gap-4 p-0 md:mt-12 md:max-w-[1080px] md:gap-6">
        {steps.map((step, idx) => (
          <motion.li
            key={step.number + step.title}
            data-step={step.number}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="overflow-hidden rounded-3xl bg-[#F6F4EF]"
          >
            <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:gap-10 md:p-10">
              {/* Image — first on mobile (visual hook), right on md+. */}
              <div className="relative order-1 w-full md:order-2 md:flex-1">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white md:aspect-[4/3]">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 64px), 480px"
                    className="object-cover"
                    priority={false}
                  />
                </div>
              </div>

              {/* Text — second on mobile, left on md+. */}
              <div className="order-2 flex flex-col gap-2.5 md:order-1 md:flex-1 md:gap-3">
                <p className="m-0 font-rethink text-[11px] font-bold tracking-[0.2em] text-heros-secondary uppercase">
                  {step.number}
                </p>
                <h3 className="m-0 font-fraunces text-[22px] leading-[1.2] font-semibold text-heros-ink md:text-[28px]">
                  {step.title}
                </h3>
                <p className="m-0 font-jakarta text-[14px] leading-[22px] font-normal text-heros-secondary md:text-base md:leading-[26px]">
                  {step.description}
                </p>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
