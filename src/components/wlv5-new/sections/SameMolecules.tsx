"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export type SameMoleculesProps = {
  /** Recoleta SemiBold 32/40 white headline. Figma 8200:347 */
  headline: string;
  /** Black 20/25 subtext below the headline. Figma 8200:387 */
  subtext?: string;
  /** Recoleta Regular 12/15 #1E293B body paragraph below the CTA.
   *  Figma 8213:574 */
  body?: string;
  /** "heros." wordmark SVG used as the 10%-opacity watermark behind the
   *  CTA. Figma 8200:337 */
  wordmark?: { src: string; alt: string };
  /** Dark pill CTA. Figma 8200:348 */
  cta: { label: string; href: string };
};

/**
 * Same Molecules — Group 2085665860 (Figma 8200:335).
 *
 * Caramel card containing (visually top→bottom):
 *   1. Headline       (Figma 8200:347 — Fraunces SemiBold 32/40 white)
 *   2. Vial photo overlay (Figma 8200:344 — masked image extending past
 *      the card's left edge, the only legitimate use of absolute here)
 *   3. Subtext        (Figma 8200:387 — Rethink 20/25 black, right side)
 *   4. CTA pill       (Figma 8200:348 — Rethink Bold 15/18 white)
 *   5. Wordmark       (Figma 8200:337 — heros. SVG watermark behind CTA)
 *   6. Body text      (Figma 8213:574 — Fraunces Regular 12/15 #1E293B)
 *
 * Implemented with normal document flow (flex column + margins) per the
 * v6 responsive refactor — the only absolute element is the vial photo
 * overlay (an intentional image overhang). All other positions come from
 * flow + spacing so the card scales gracefully from 320 → 430px viewports.
 */
export default function SameMolecules({
  headline,
  subtext,
  body,
  wordmark,
  cta,
}: SameMoleculesProps) {
  return (
    <motion.section
      data-section="same-molecules"
      data-figma-node="8200:335"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      aria-label="Same molecules at a fraction of the price"
      className="w-full py-4 md:py-10"
      style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
    >
      <div
        data-figma-node="8200:335"
        data-name="Group 2085665860"
        className="relative mx-auto w-full max-w-[335px] overflow-hidden bg-heros-cream"
        style={{ borderRadius: 16 }}
      >
        {/* Vial photo overlay — Figma 8200:344. Absolute because it
            INTENTIONALLY overhangs the card's left edge (a deliberate
            design choice — the only legitimate absolute use here).
            pointer-events-none so it doesn't block the CTA. Positioned
            by % so it scales with card width on narrower viewports. */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          aria-hidden
          className="pointer-events-none absolute z-0"
          style={{
            top: "22%",
            left: "-44%",
            width: "113%",
            aspectRatio: "378.694 / 322.902",
            filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.25))",
            transform: "rotate(-14.28deg)",
          }}
        >
          <Image
            src="/wlv5/samemolecules-zepbound-stat.png"
            alt=""
            fill
            sizes="378px"
            className="object-contain"
            priority={false}
          />
        </motion.div>

        {/* Content stack — relative z-10 above the vial overlay. */}
        <div className="relative z-10 flex flex-col items-stretch gap-6 px-6 pt-8 pb-6">
          {/* 1. Headline — Fraunces SemiBold 32/40 white centered. */}
          <motion.h2
            data-figma-node="8200:347"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="m-0 text-center font-fraunces font-semibold text-white"
            style={{
              fontSize: 32,
              lineHeight: "40px",
              letterSpacing: "-0.03em",
            }}
          >
            {headline}
          </motion.h2>

          {/* 2. Subtext — right-aligned per Figma 8200:387.
              Spacer above pushes subtext into vial overlay area. */}
          {subtext && (
            <motion.p
              data-figma-node="8200:387"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="m-0 ml-auto font-rethink font-normal text-black"
              style={{
                marginTop: 80,
                maxWidth: 160,
                fontSize: 20,
                lineHeight: "25px",
                letterSpacing: "-0.03em",
              }}
            >
              {subtext}
            </motion.p>
          )}

          {/* 3. CTA region — relative container hosting wordmark watermark
              behind the CTA pill. */}
          <div className="relative" style={{ marginTop: 28 }}>
            {/* Wordmark — Figma 8200:337. Sits behind CTA at 10% opacity. */}
            {wordmark && (
              <div
                data-figma-node="8200:337"
                aria-hidden
                className="pointer-events-none absolute inset-x-0 opacity-10"
                style={{ top: 28, height: 98.2 }}
              >
                <Image
                  src={wordmark.src}
                  alt=""
                  fill
                  sizes="335px"
                  className="object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </div>
            )}

            {/* CTA pill — Figma 8200:348. Fluid: max 265px, fits any card. */}
            <Link
              data-figma-node="8200:348"
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={cta.label}
              className="relative mx-auto flex items-center justify-center rounded-full border border-[rgba(39,25,25,0.01)] bg-heros-charcoal drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
              style={{
                width: "100%",
                maxWidth: 265,
                height: 44,
                padding: "7px 16px",
              }}
            >
              <span
                data-figma-node="8200:349"
                className="font-rethink font-bold text-white"
                style={{
                  fontSize: 15,
                  lineHeight: "18px",
                  letterSpacing: "-0.03em",
                }}
              >
                {cta.label}
              </span>
            </Link>
          </div>

          {/* 4. Body — Fraunces Regular 12/15 #1E293B per Figma 8213:574.
              Sits below the CTA in normal flow. */}
          {body && (
            <p
              data-figma-node="8213:574"
              className="m-0 font-fraunces font-normal"
              style={{
                marginTop: 56,
                fontSize: 12,
                lineHeight: "15px",
                letterSpacing: "-0.03em",
                color: "#1E293B",
              }}
            >
              {body}
            </p>
          )}
        </div>
      </div>
    </motion.section>
  );
}
