"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export type FinalCTAProps = {
  /** Primary CTA button (start GLP-1 assessment). Reuses the same href as
   *  the Hero primary CTA so the funnel is consistent. */
  primaryCta: { label: string; href: string };
  /** Secondary CTA — "Check eligibility — 60sec". Reuses the existing
   *  pricing.cta href so there is no new URL surface. */
  secondaryCta: { label: string; href: string };
};

/**
 * FinalCTA — Figma desktop frame 8974:2374 (1440×435).
 *
 * Closing CTA band between FAQ and Footer. Renders ONLY at lg+
 * (`hidden lg:block`). Mobile has no closing CTA band per the v6 mobile
 * spec; the FloatingCTA pill covers that need.
 *
 * Figma child structure (from get_metadata; get_design_context timed out
 * on the 10872-tall frame, so layout sizing is derived from node positions
 * + sizes):
 *
 *   Eyebrow:   "READY TO START?" (w=129 h=17, small uppercase)
 *   Headline:  "Shed the weight. Keep your life." (w=835 h=64, ~56-60px display)
 *   Subline:   "From $149/mo. 60-second eligibility check. 100% refund if not
 *               medically approved"  (w=693 h=28)
 *   CTA row:   543×62 — two pill buttons side by side (each 281×62)
 *
 * TODO(strapi-pr2): migrate the eyebrow / headline / subline strings to a
 * `finalCta` block in the wlv5 fixture + Strapi schema so editors can tune
 * the closing copy without a code deploy. For the foundation PR these are
 * hardcoded from verified Figma source-of-truth text nodes.
 */
export default function FinalCTA({ primaryCta, secondaryCta }: FinalCTAProps) {
  return (
    <section
      data-section="final-cta"
      data-figma-node="8974:2374"
      aria-label="Get started with Heros"
      className="hidden lg:flex w-full flex-col items-center justify-center gap-6 py-24 px-16 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center gap-5"
      >
        {/* Eyebrow — Figma text node, uppercase letterspaced */}
        <p className="m-0 font-jakarta text-xs font-semibold uppercase tracking-[0.18em] text-heros-caramel">
          Ready to start?
        </p>

        {/* Headline — display size, two-line allowed. Body color. */}
        <h2 className="m-0 max-w-[880px] font-jakarta text-[56px] leading-[64px] font-semibold tracking-[-0.56px] text-heros-body">
          Shed the weight. Keep your life.
        </h2>

        {/* Subline — supporting copy. Same body color, smaller weight. */}
        <p className="m-0 max-w-[720px] font-jakarta text-lg leading-7 font-medium text-heros-body/80">
          From $149/mo. 60-second eligibility check. 100% refund if not medically
          approved.
        </p>
      </motion.div>

      {/* CTA button row — two pills side by side, mirroring the Figma layout */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
        className="mt-4 flex flex-row items-center justify-center gap-4"
      >
        <Link
          href={primaryCta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-[62px] min-w-[281px] items-center justify-center gap-2 rounded-full bg-black px-10 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-heros-body hover:shadow-[0_12px_28px_rgba(0,0,0,0.24)] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-heros-caramel focus-visible:ring-offset-2 focus-visible:outline-none"
          aria-label={primaryCta.label}
        >
          <span className="font-rethink text-base leading-6 font-semibold tracking-[-0.03em] whitespace-pre text-white transition-transform duration-200 group-hover:translate-x-[2px]">
            {primaryCta.label}
          </span>
        </Link>

        <Link
          href={secondaryCta.href}
          className="flex h-[62px] min-w-[281px] items-center justify-center rounded-full border-2 border-heros-body bg-transparent px-10 transition-[background-color,box-shadow,transform] duration-200 hover:bg-heros-body hover:text-white active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-heros-caramel focus-visible:ring-offset-2 focus-visible:outline-none"
          aria-label={secondaryCta.label}
        >
          <span className="font-rethink text-base leading-6 font-semibold tracking-[-0.03em] whitespace-pre">
            {secondaryCta.label}
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
