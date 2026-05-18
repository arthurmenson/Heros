"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type CustomerCard = {
  /** Single-letter initial in the circle (e.g. "H", "M", "P", "J") */
  initial: string;
  /** Background hex for the initial circle (#f4e8da, #fbf4ea, #f7efe6) */
  initialBg?: string;
  /** Optional photo (overrides the initial circle visually) */
  photo?: { src: string; alt: string; width?: number; height?: number };
  /** Author display name (e.g. "Harriet M.") */
  name: string;
  /** Meta line "Phoenix, AZ · 22 lbs · 4 months" */
  meta: string;
  /** Star rating 1-5; renders as ★ characters */
  rating: number;
  /** Review quote text */
  quote: string;
};

export type CustomerSaysProps = {
  /** Recoleta SemiBold 24/32 heading. Figma 8200:282 — currently
   *  reads "Their Journey With Heros" (rendered text wins over layer
   *  name per FIGMA_FRESHNESS_CHECK.md). */
  heading: string;
  cards: ReadonlyArray<CustomerCard>;
};

/**
 * Customer Says — Figma 8200:281. 5 testimonial cards in a horizontal
 * scroll container. Each card has:
 *   - 40×40 initial circle (or 48×48 photo overlay for card #1)
 *   - Name (Rethink Sans Bold 13/17)
 *   - Meta line (Rethink Sans Regular 11/14 #7D7168)
 *   - 5-star rating (#B96A45)
 *   - Quote (Rethink Sans 12/18 #49423C)
 */
export default function CustomerSays({ heading, cards }: CustomerSaysProps) {
  return (
    <motion.section
      data-section="customer-says"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="Customer testimonials"
      className="w-full py-6 md:py-12"
    >
      <h2 className="m-0 mb-6 px-5 text-center font-fraunces text-2xl leading-8 font-semibold text-black md:text-[36px] md:leading-[44px] lg:text-[44px] lg:leading-[52px]">
        {heading}
      </h2>

      <ul className="m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [&::-webkit-scrollbar]:hidden md:mx-auto md:max-w-[1280px] md:grid md:snap-none md:grid-cols-3 md:overflow-visible md:px-10 lg:grid-cols-5 lg:px-16">
        {cards.map((card) => (
          <li
            key={card.name}
            className="flex w-[240px] shrink-0 snap-start flex-col gap-3.5 rounded-2xl border border-heros-border-cream bg-white p-[18px] py-5 md:w-full md:shrink"
          >
            {/* Head row: initial circle + name + meta */}
            <div className="flex h-10 items-center gap-2.5">
              <div
                className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full"
                style={{ background: card.initialBg ?? "#F4E8DA" }}
              >
                <span className="font-rethink text-base leading-[21px] font-bold text-heros-body">
                  {card.initial}
                </span>
                {card.photo && (
                  <span className="absolute -top-1 -right-1 h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={card.photo.src}
                      alt={card.photo.alt}
                      width={card.photo.width ?? 96}
                      height={card.photo.height ?? 96}
                      sizes="48px"
                      className="h-full w-full object-cover"
                    />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-0.5 overflow-hidden">
                <p className="m-0 truncate font-rethink text-[13px] leading-[17px] font-bold text-[#0A0A0A]">
                  {card.name}
                </p>
                <p className="m-0 truncate font-rethink text-[11px] leading-[14px] font-normal text-heros-muted">
                  {card.meta}
                </p>
              </div>
            </div>

            {/* Stars */}
            <p
              aria-label={`${card.rating} of 5 stars`}
              className="m-0 font-rethink text-xs leading-4 font-bold tracking-wide whitespace-nowrap text-heros-orange-tag"
            >
              {"★".repeat(Math.max(0, Math.min(5, card.rating)))}
            </p>

            {/* Quote */}
            <p className="m-0 font-rethink text-xs leading-[18px] font-normal text-[#49423C]">
              {`“${card.quote}”`}
            </p>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
