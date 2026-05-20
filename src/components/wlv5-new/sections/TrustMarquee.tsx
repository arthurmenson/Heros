"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export type TrustMarqueeLogo = {
  label: string;
  /** "serif" → DM Serif Display; default → Rethink Sans. */
  font?: "serif" | "default";
  /** "bold" → 700; "medium" → 500. Default "bold". */
  weight?: "bold" | "medium";
  /** Per-logo size override (Figma uses different sizes per brand). */
  sizePx?: number;
  /** Letter-spacing in px. Negative for tight (WebMD), positive for SHOUTING. */
  trackingPx?: number;
};

export type TrustMarqueeProps = {
  /** Two-line eyebrow (Fraunces SemiBold 20/22). Figma 8729:215. */
  headline: { line1: string; line2: string };
  /** Unique logos — component duplicates the list once for seamless CSS scroll. */
  logos: ReadonlyArray<TrustMarqueeLogo>;
};

/**
 * Trust Marquee — Figma 8729:214 (WLV5-V6-TRUST-MARQUEE).
 *
 * Cream-bg band with 2-line eyebrow + infinite-scroll marquee of press
 * logos rendered as text in their brand fonts. Pure CSS scroll
 * (.wlv6-marquee-track keyframes in globals.css); respects
 * prefers-reduced-motion via the media query in that same block.
 */
export default function TrustMarquee({ headline, logos }: TrustMarqueeProps) {
  // Duplicate for the seamless -50% translate
  const looped = [...logos, ...logos];

  // Pause the CSS marquee animation when the section is off-screen.
  // Continuous animations cost compositor work even when not visible;
  // pausing them off-screen eliminates that work and reduces scroll jank
  // on long landing pages. IntersectionObserver fires once per visibility
  // change, so the cost is trivial.
  const trackRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.style.animationPlayState = entry.isIntersecting
          ? "running"
          : "paused";
      },
      // 100px rootMargin so the animation resumes a beat before the
      // section scrolls into view — prevents visible "stuttering" on
      // entry where the first logos suddenly start moving.
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <motion.section
      data-section="trust-marquee"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="Press mentions"
      className="bg-heros-marquee-bg flex w-screen flex-col items-center gap-3.5 pt-7 pb-6 [margin-left:calc(50%-50vw)] [margin-right:calc(50%-50vw)] md:w-auto md:gap-5 md:pt-10 md:pb-8 md:[margin-left:0] md:[margin-right:0]"
    >
      <h2 className="m-0 w-full text-center font-fraunces text-[20px] leading-[22px] font-semibold text-heros-body md:text-[26px] md:leading-[30px]">
        <span className="block md:inline">{headline.line1}</span>
        <span className="block md:inline md:ml-2">{headline.line2}</span>
      </h2>

      <div className="relative h-11 w-full overflow-hidden px-6 md:h-14 md:px-12">
        <div
          ref={trackRef}
          className="wlv6-marquee-track flex h-11 w-max items-center gap-9 whitespace-nowrap md:h-14 md:gap-14"
        >
          {looped.map((l, i) => (
            <span
              key={`${l.label}-${i}`}
              aria-hidden={i >= logos.length ? "true" : undefined}
              className={`shrink-0 text-heros-muted ${
                l.font === "serif" ? "font-dm-serif" : "font-rethink"
              } ${l.weight === "medium" ? "font-medium" : "font-bold"}`}
              style={{
                fontSize: l.sizePx ? `${l.sizePx}px` : undefined,
                letterSpacing:
                  typeof l.trackingPx === "number"
                    ? `${l.trackingPx}px`
                    : undefined,
              }}
            >
              {l.label}
            </span>
          ))}
        </div>
        {/* Left + right fade gradients — match the cream bg */}
        <div
          aria-hidden
          className="from-heros-marquee-bg pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r to-transparent"
        />
        <div
          aria-hidden
          className="to-heros-marquee-bg pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-r from-transparent"
        />
      </div>
    </motion.section>
  );
}
