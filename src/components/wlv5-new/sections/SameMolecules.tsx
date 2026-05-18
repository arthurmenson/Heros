"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export type SameMoleculesProps = {
  /** Recoleta SemiBold 32/40 white headline. Figma 8200:347 */
  headline: string;
  /** Black 20/25 subtext below the headline. Figma 8200:387 */
  subtext?: string;
  /** Dark pill CTA at the bottom. Figma 8200:348 */
  cta: { label: string; href: string };
};

/**
 * Same Molecules — Figma 8200:335 (cream card + everything inside).
 *
 * #FFDCA7 cream card with:
 *   - Decorative "Zepbound stat" overlay card rotated -14° in the
 *     upper-left, with drop shadow (Figma 8200:344 mask group)
 *   - White Recoleta headline ("The same molecules behind today's
 *     leading GLP-1s")
 *   - Black "At a fraction of the price" subtext
 *   - Big white "heros." wordmark watermark (10% opacity, behind text)
 *   - Black pill CTA "Start GLP-1 Assessment →"
 *
 * The Zepbound stat image was added in v6 — Figma node 8200:346,
 * exported as /wlv5/samemolecules-zepbound-stat.png. Drop-shadow
 * provided by Tailwind's drop-shadow-2xl.
 */
export default function SameMolecules({
  headline,
  subtext,
  cta,
}: SameMoleculesProps) {
  return (
    <motion.section
      data-section="same-molecules"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      aria-label="Same molecules at a fraction of the price"
      className="w-full px-4 py-4 md:px-10 md:py-10 lg:px-16"
    >
      <div className="relative h-[495px] w-full overflow-hidden rounded-2xl bg-heros-cream md:h-[600px] lg:h-[700px]">
        {/* Zepbound stat overlay — rotated -14° in upper-left */}
        <motion.div
          initial={{ opacity: 0, rotate: -14, x: -40 }}
          whileInView={{ opacity: 1, rotate: -14.28, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="absolute top-[79px] -left-[10px] w-[195px] origin-center drop-shadow-2xl md:top-[120px] md:-left-4 md:w-[280px] lg:top-[140px] lg:left-4 lg:w-[340px]"
          aria-hidden
        >
          <Image
            src="/wlv5/samemolecules-zepbound-stat.png"
            alt=""
            width={654}
            height={500}
            sizes="195px"
            className="block h-auto w-full rounded-md"
          />
        </motion.div>

        {/* Heros wordmark watermark — large, 10% opacity, behind text */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[60px] left-1/2 w-[335px] -translate-x-1/2 opacity-10"
        >
          <p className="m-0 text-center font-fraunces text-[100px] leading-none font-bold tracking-[-0.06em] text-white">
            heros.
          </p>
        </div>

        {/* Headline — white Recoleta SemiBold 32/40, centered, top region */}
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="absolute top-8 left-1/2 m-0 w-[321px] -translate-x-1/2 text-center font-fraunces text-[32px] leading-[40px] font-semibold tracking-[-0.03em] text-white md:top-14 md:w-[520px] md:text-[44px] md:leading-[52px] lg:top-20 lg:w-[640px] lg:text-[56px] lg:leading-[64px]"
        >
          {headline}
        </motion.h2>

        {/* Subtext — black 20/25 Rethink Sans, sits ~237px from top */}
        {subtext && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="absolute top-[237px] right-7 m-0 font-rethink text-[20px] leading-[25px] font-normal tracking-[-0.03em] text-black md:top-[300px] md:right-12 md:text-[26px] md:leading-[32px] lg:top-[360px] lg:right-20 lg:text-[32px] lg:leading-[40px]"
          >
            {subtext}
          </motion.p>
        )}

        {/* Dark pill CTA — bottom-center */}
        <Link
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-[6px] left-1/2 flex h-11 w-[265px] -translate-x-1/2 items-center justify-center rounded-full bg-heros-charcoal px-4 py-[7px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
          aria-label={cta.label}
        >
          <span className="font-rethink text-[15px] leading-[18px] font-bold tracking-[-0.03em] text-white">
            {cta.label}
          </span>
        </Link>
      </div>
    </motion.section>
  );
}
