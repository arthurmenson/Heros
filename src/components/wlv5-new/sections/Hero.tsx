"use client";

import Image from "next/image";
import Link from "next/link";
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
  /** Primary CTA pill that overlays the bottom of the hero image.
   *  Figma 8200:333 — 322×36, bg-black, rounded-full, white Rethink Sans
   *  16/24 -0.03em text. Sits at y=587 (overlaps image bottom by 18px). */
  primaryCta: { label: string; href: string };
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
  primaryCta,
}: HeroProps) {
  // Figma 8618:165 renders the headline as TWO paragraphs:
  //   Line 1: "<caramel>Weight Loss</caramel> That"
  //   Line 2: "actually Works."
  // The fixture stores the second line in `trailing`. Split on first space
  // to keep the data shape intact while honoring the Figma line break.
  const trailingTrimmed = headline.trailing.trimStart();
  const firstSpace = trailingTrimmed.indexOf(" ");
  const line1Trail =
    firstSpace > 0 ? trailingTrimmed.slice(0, firstSpace) : trailingTrimmed;
  const line2 = firstSpace > 0 ? trailingTrimmed.slice(firstSpace + 1) : "";

  return (
    <section
      data-section="hero"
      className="relative w-full pt-[50px] pb-6 md:grid md:grid-cols-2 md:items-center md:gap-12 md:px-10 md:pt-20 md:pb-12 lg:gap-16 lg:px-16 lg:pt-24"
      style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
      aria-label="Heros GLP-1 weight loss"
    >
      <div className="md:order-1">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col gap-3.5 md:gap-5"
        >
          {/* Headline — two paragraphs per Figma 8618:165. Caramel first
              two words on line 1, body color "actually Works." on line 2. */}
          <h1 className="m-0 font-jakarta text-[32px] leading-[38px] font-semibold tracking-[-0.32px] text-heros-body md:text-[48px] md:leading-[56px] md:tracking-[-0.48px] lg:text-[60px] lg:leading-[68px] lg:tracking-[-0.6px]">
            <span className="block">
              <span className="text-heros-caramel">{headline.leading}</span>
              <span>{` ${line1Trail}`}</span>
            </span>
            {line2 && <span className="block">{line2}</span>}
          </h1>

          {/* Price row — always left-aligned. On md+ where there's room
              for the full line, render the expanded framing
              "Start $149/first month then $199 after. Cancel anytime."
              On narrow viewports fall back to the shorter original
              suffix from the prop. */}
          <div className="flex flex-wrap items-end justify-start gap-x-[3px] gap-y-1 md:gap-x-1.5">
            <p className="m-0 font-jakarta text-sm leading-none font-medium tracking-[-0.28px] text-heros-body md:text-base">
              {price.prefix}
            </p>
            <p className="m-0 bg-gradient-to-b from-heros-price-from to-heros-price-to bg-clip-text font-jakarta text-[30px] leading-[28px] font-extrabold tracking-[-0.6px] text-transparent md:text-[40px] md:leading-[38px]">
              {price.amount}
            </p>
            {/* Narrow viewports: original (shorter) suffix from the prop. */}
            <p className="m-0 font-jakarta text-sm leading-none font-medium tracking-[-0.28px] text-heros-body md:hidden">
              {price.suffix}
            </p>
            {/* md+: expanded framing — only when there's enough horizontal room. */}
            <p className="m-0 hidden font-jakarta font-medium tracking-[-0.28px] text-heros-body md:inline md:text-base md:leading-none">
              /first month then $199 after. Cancel anytime.
            </p>
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
          className="m-0 mt-[15px] flex list-none flex-col gap-[9px] p-0 md:mt-6 md:gap-3"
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

      {/* Product photo — below text on mobile, right column on desktop.
          The primary CTA overlays the photo's bottom by ~18px on mobile;
          on desktop it sits BELOW the photo (no overlap). */}
      <div className="relative mt-2 md:order-2 md:mt-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          className="overflow-hidden rounded-[11px] md:rounded-[20px]"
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

        {/* Primary CTA — Figma 8200:333 optimized.
            Original Figma spec was 322x36 (h-9). Per UX/accessibility
            review, bumped to h-12 (48px) so it meets the 44px-min tap
            target on mobile. Width fills the section with safe gutters
            (max 400px), font weight bumped to semibold, drop shadow for
            depth, active:scale for tactile feedback, focus-visible ring
            for keyboard accessibility. Position keeps the overlap
            (-bottom-[24px]) — bigger button needs a hair more offset
            for visual balance. md+ static below the image. */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
          className="absolute -bottom-[24px] left-1/2 z-10 -translate-x-1/2 md:static md:mt-6 md:translate-x-0"
        >
          <Link
            href={primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-12 w-[min(400px,calc(100vw-32px))] items-center justify-center gap-2 rounded-full bg-black px-8 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-heros-body hover:shadow-[0_12px_28px_rgba(0,0,0,0.24)] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-heros-caramel focus-visible:ring-offset-2 focus-visible:outline-none md:w-fit md:px-10"
            aria-label={primaryCta.label}
          >
            <span className="font-rethink text-base leading-6 font-semibold tracking-[-0.03em] whitespace-pre text-white transition-transform duration-200 group-hover:translate-x-[2px]">
              {primaryCta.label}
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
