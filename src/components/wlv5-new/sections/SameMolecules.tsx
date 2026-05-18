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
 * Same Molecules — Figma 8200:335 (cream card + everything inside).
 *
 * All children are absolutely positioned from the card's top-left
 * (335×495 on mobile) using the exact Figma offsets:
 *
 *   Headline (8200:347)     top=32   ml=card-center
 *   Vial mask  (8200:344)   top=109  left=-132 (extends beyond card)
 *   Subtext  (8200:387)     top=237  right≈card-padding
 *   CTA      (8200:348)     top=365  center
 *   Wordmark (8200:337)     top=393  full card width, opacity 0.1
 *   Body     (8213:574)     top=441  left=26 (291 wide)
 *
 * Mobile-first; desktop scales the card height and re-centers content.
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
      className="w-full px-4 py-4 md:px-10 md:py-10 lg:px-16"
    >
      {/* Card is mobile-locked at exactly 335×495 on ALL breakpoints —
          all children (vial, headline, subtext, CTA, wordmark, body) are
          positioned with absolute pixel offsets keyed to that exact size
          per Figma 8200:335. Stretching the card on md/lg breaks every
          child's positioning. The card centers via mx-auto on wider
          screens; section margin gives breathing room. */}
      <div
        data-figma-node="8200:335"
        data-name="Group 2085665860"
        className="relative mx-auto overflow-hidden bg-heros-cream"
        style={{ width: 335, height: 495, borderRadius: 16 }}
      >
        {/* Vial photo mask group — Figma 8200:344. Figma positions this at
            x=-132.05 y=2473.87 (absolute), w=378.69 h=322.90, rotated
            -14.28°. Inside the card (card y=2364), the offset is top=109,
            left=-147 (so the image extends past the left card edge).
            Rendered as a masked PNG via the Figma image export. */}
        <motion.div
          initial={{ opacity: 0, rotate: -14, x: -40 }}
          whileInView={{ opacity: 1, rotate: -14.28, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          aria-hidden
          className="absolute"
          style={{
            top: "109.87px",
            left: "-147.05px",
            width: "378.694px",
            height: "322.902px",
            filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.25))",
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ transform: "rotate(-14.28deg)" }}
          >
            <Image
              src="/wlv5/samemolecules-zepbound-stat.png"
              alt=""
              width={654}
              height={500}
              sizes="378px"
              className="block h-[249.929px] w-[327.155px] rounded-md object-cover"
            />
          </div>
        </motion.div>

        {/* Heros wordmark watermark — Figma 8200:337. 335×98.2 at top=393,
            opacity 0.1, white. We use the wordmark SVG file at 10%
            opacity so it matches the Figma vector exactly. */}
        {wordmark && (
          <div
            aria-hidden
            className="pointer-events-none absolute opacity-10"
            style={{ top: "393px", left: 0, width: "335px", height: "98.2px" }}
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

        {/* Headline — Figma 8200:347 — white Recoleta SemiBold 32/40
            -0.03em, centered, top=32, width=321. */}
        <motion.h2
          data-figma-node="8200:347"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="absolute m-0 text-center font-fraunces font-semibold text-white"
          style={{
            top: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "321px",
            fontSize: "32px",
            lineHeight: "40px",
            letterSpacing: "-0.03em",
          }}
        >
          {headline}
        </motion.h2>

        {/* Subtext — Figma 8200:387 — black Rethink Sans 20/25 -0.03em,
            at left=177 (right side of card), top=237, width=160. */}
        {subtext && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="absolute m-0 font-rethink font-normal text-black"
            style={{
              top: "237px",
              left: "177px",
              width: "160px",
              fontSize: "20px",
              lineHeight: "25px",
              letterSpacing: "-0.03em",
            }}
          >
            {subtext}
          </motion.p>
        )}

        {/* Dark pill CTA — Figma 8200:348. 265×44 at top=365, centered.
            Rethink Sans Bold 15/18 -0.45px white text. Uses drop-shadow
            (CSS filter) NOT box-shadow per Figma; blur radius is 2px
            (not 4) and a near-invisible 1px border rgba(39,25,25,0.01). */}
        <Link
          data-figma-node="8200:348"
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={cta.label}
          className="absolute flex items-center justify-center rounded-full border border-[rgba(39,25,25,0.01)] bg-heros-charcoal drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
          style={{
            top: "365px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "265px",
            height: "44px",
            padding: "7px 16px",
          }}
        >
          <span
            data-figma-node="8200:349"
            className="font-rethink font-bold text-white"
            style={{
              fontSize: "15px",
              lineHeight: "18px",
              letterSpacing: "-0.03em",
            }}
          >
            {cta.label}
          </span>
        </Link>

        {/* Body text — Figma 8213:574. Recoleta Regular 12/15 -0.03em
            #1E293B, at top=441 left=26 width=299. Sits below the CTA. */}
        {body && (
          <p
            className="absolute m-0 font-fraunces font-normal"
            style={{
              top: "441px",
              left: "26px",
              width: "299px",
              fontSize: "12px",
              lineHeight: "15px",
              letterSpacing: "-0.03em",
              color: "#1E293B",
            }}
          >
            {body}
          </p>
        )}
      </div>
    </motion.section>
  );
}
