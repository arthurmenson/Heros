"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export type PricingTier = {
  id: string;
  /** Tab label — "Monthly" or "3-Month" */
  label: string;
  /** Badge label shown next to the 3-Month tab (e.g. "SAVE $102") */
  badgeLabel?: string;
  /** Pill inside the card (e.g. "INTRO OFFER", "BEST VALUE") */
  introBadge: string;
  /** Big price (e.g. "$149") */
  price: string;
  /** Smaller suffix next to price (e.g. "first month") */
  priceSuffix?: string;
  /** Recurring frequency (e.g. "/month") */
  per: string;
  /** Foot-note under the price ("Then $199/mo · Cancel anytime") */
  note: string;
};

export type PricingProps = {
  /** Card heading — Fraunces Bold 22/27 ("Compounded GLP-1s"). */
  heading: string;
  /** Tabs + cards. Index 0 is shown by default. */
  tiers: ReadonlyArray<PricingTier>;
  /** Three green-check benefits shown on the right side of the active card. */
  bullets: ReadonlyArray<string>;
  /** "Buy now, Pay later with" row + payment icons. */
  payment: {
    label: string;
    icons: ReadonlyArray<{ src: string; alt: string }>;
  };
};

/**
 * Pricing — Figma 8200:389 / 8599:189 / 8618:666.
 *
 * White card containing:
 *   1. Centered Fraunces heading "Compounded GLP-1s"
 *   2. Pill toggle (Monthly / 3-Month with SAVE $102 badge)
 *   3. Pricing card with INTRO OFFER pill + price + 3 green-check benefits
 *   4. "Buy now, Pay later with" row + Klarna + Afterpay icons
 *
 * Tab state is local (client component). Default = first tier.
 */
export default function Pricing({
  heading,
  tiers,
  bullets,
  payment,
}: PricingProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = tiers[activeIdx] ?? tiers[0];

  return (
    <motion.section
      data-section="pricing"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="Pricing"
      className="mx-auto flex w-full max-w-[326px] flex-col items-center gap-5 px-4 py-4 md:max-w-[640px] md:py-10 lg:max-w-[800px]"
    >
      <div className="flex w-[290px] flex-col items-center gap-3.5 md:w-full md:gap-6">
        {/* Heading — Fraunces Bold 22/27 (mobile) → 32/40 (md) */}
        <h2 className="m-0 font-fraunces text-[22px] leading-[27px] font-bold text-heros-ink md:text-[32px] md:leading-[40px]">
          {heading}
        </h2>

        {/* Toggle tabs — pill #F5F3F0, 4px padding, gap 4 */}
        <div
          role="tablist"
          aria-label="Pricing frequency"
          className="flex h-[45px] w-[290px] items-center gap-1 rounded-full bg-[#F5F3F0] p-1 md:h-12 md:w-[400px]"
        >
          {tiers.map((t, i) => {
            const isActive = i === activeIdx;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(i)}
                className={`flex h-[37px] flex-1 items-center justify-center gap-2.5 rounded-full px-[18px] transition-shadow ${
                  isActive
                    ? "bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
                    : "bg-transparent"
                }`}
              >
                <span
                  className={`font-rethink text-[13px] leading-[17px] ${
                    isActive
                      ? "font-semibold text-heros-ink"
                      : "font-medium text-heros-secondary"
                  }`}
                >
                  {t.label}
                </span>
                {t.badgeLabel && !isActive && (
                  <span className="font-rethink text-[9px] leading-[12px] font-bold tracking-[0.5px] text-heros-success-deep">
                    {t.badgeLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Pricing card — flip via Framer when activeIdx changes */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="flex w-[290px] items-center gap-6 rounded-2xl border border-heros-border-soft bg-white p-[18px] md:w-[460px] md:gap-10 md:p-7"
        >
          {/* Card left — intro pill + price + note */}
          <div className="flex flex-1 flex-col items-start gap-2.5">
            <span className="inline-flex items-center rounded-full bg-heros-success-bg px-2.5 py-1">
              <span className="font-rethink text-[11px] leading-[14px] font-bold tracking-[0.6px] text-heros-success-deep">
                {active.introBadge}
              </span>
            </span>
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-jakarta text-[32px] leading-[40px] font-bold text-heros-body">
                {active.price}
              </span>
              {active.priceSuffix && (
                <span className="font-rethink text-[13px] leading-[17px] font-normal text-heros-secondary">
                  {active.priceSuffix}
                </span>
              )}
            </div>
            <p className="m-0 font-rethink text-xs leading-4 font-normal text-heros-secondary">
              {active.note}
            </p>
          </div>

          {/* Card right — 3 check benefits */}
          <ul className="m-0 flex w-[149px] flex-col gap-2.5 p-0">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2.5 whitespace-nowrap"
              >
                <Check className="h-4 w-4 shrink-0 stroke-[3] text-heros-success" />
                <span className="font-rethink text-[13px] leading-[17px] font-medium text-heros-ink">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Buy now, Pay later with — Figma 8618:666 */}
      <div className="flex items-center justify-center gap-3.5">
        <p className="m-0 font-jakarta text-sm leading-[18px] font-medium text-heros-body">
          {payment.label}
        </p>
        <div className="flex items-center gap-[7px]">
          {payment.icons.map((icon) => (
            <div
              key={icon.alt}
              className="relative h-[26px] w-[26px] overflow-hidden rounded-[7px]"
            >
              <Image
                src={icon.src}
                alt={icon.alt}
                fill
                className="object-cover"
                sizes="26px"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
