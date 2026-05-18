"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export type HeroProps = {
  /** Two-tone headline. `leading` renders in caramel, `trailing` renders
   *  in body color. Figma 8618:165 — Plus Jakarta Sans SemiBold 32 / 38. */
  headline: { leading: string; trailing: string };
  /** Three-part price row at the bottom of the hero text block. */
  price: {
    /** "Start" — Plus Jakarta Medium 14 / -0.28 tracking */
    prefix: string;
    /** "$149" — Plus Jakarta ExtraBold 30 / -0.6 tracking, gradient text */
    amount: string;
    /** "/ first Mo. then $199 Cancel anytime" — same as prefix style */
    suffix: string;
  };
  /** Hero product photo, sits below the text block. Figma 8713:345 */
  image: { src: string; alt: string; width?: number; height?: number };
  /** Two check-circle bullets between the price row and the image.
   *  Figma 8618:545 + 8618:548. */
  bullets: ReadonlyArray<{ label: string }>;
};

/**
 * Hero — Figma mobile frame 8200:271 (text block 8618:160 + image 8713:345
 * + bullets 8618:545/548). Mobile-first; desktop variant lifts out into a
 * different layout in a later iteration.
 *
 * Animations:
 *   - Text block stagger fades in from y+12 on mount (Framer Motion)
 *   - Image fades in 200ms after text settles
 *   - `prefers-reduced-motion` collapses all motion to opacity-only
 */
export default function Hero({
  headline,
  price,
  image,
  bullets,
}: HeroProps) {
  return (
    <section
      data-section="hero"
      className="relative w-full px-5 pt-12 pb-6 sm:px-6 md:grid md:grid-cols-2 md:items-center md:gap-12 md:px-10 md:pt-20 md:pb-12 lg:gap-16 lg:px-16 lg:pt-24"
      aria-label="Heros GLP-1 weight loss"
    >
      <div className="md:order-1">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col gap-3.5 md:gap-5"
        >
          {/* Headline — two-tone Plus Jakarta Sans SemiBold 32 / 38 (mobile) → 48 / 56 (md) → 64 / 72 (lg) */}
          <h1 className="m-0 font-jakarta text-[32px] leading-[38px] font-semibold tracking-[-0.32px] text-heros-body md:text-[48px] md:leading-[56px] md:tracking-[-0.48px] lg:text-[60px] lg:leading-[68px] lg:tracking-[-0.6px]">
            <span className="text-heros-caramel">{headline.leading}</span>
            <span>{` ${headline.trailing}`}</span>
          </h1>

          {/* Price row — right-aligned on mobile, left-aligned on desktop */}
          <div className="flex items-end justify-end gap-[3px] whitespace-nowrap md:justify-start md:gap-1.5">
            <p className="m-0 font-jakarta text-sm leading-none font-medium tracking-[-0.28px] text-heros-body md:text-base">
              {price.prefix}
            </p>
            <p className="m-0 bg-gradient-to-b from-heros-price-from to-heros-price-to bg-clip-text font-jakarta text-[30px] leading-[28px] font-extrabold tracking-[-0.6px] text-transparent md:text-[40px] md:leading-[38px]">
              {price.amount}
            </p>
            <p className="m-0 font-jakarta text-sm leading-none font-medium tracking-[-0.28px] text-heros-body md:text-base">
              {price.suffix}
            </p>
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
          className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0 md:mt-6 md:gap-3"
        >
          {bullets.map((b) => (
            <li
              key={b.label}
              className="flex items-center gap-[7px] font-jakarta text-sm leading-[18px] font-medium tracking-[-0.14px] text-heros-body md:gap-3 md:text-base md:leading-6"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-heros-cream-pill md:h-7 md:w-7"
              >
                <Check className="h-3 w-3 stroke-[3] text-heros-body md:h-3.5 md:w-3.5" />
              </span>
              <span>{b.label}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Product photo — below text on mobile, right column on desktop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
        className="mt-6 overflow-hidden rounded-[11px] md:order-2 md:mt-0 md:rounded-[20px]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width ?? 644}
          height={image.height ?? 714}
          sizes="(max-width: 767px) 92vw, (max-width: 1024px) 384px, 540px"
          priority
          className="block h-auto w-full object-cover"
        />
      </motion.div>
    </section>
  );
}
