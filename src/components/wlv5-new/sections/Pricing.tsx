"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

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
  /** Card heading — Fraunces Bold 22 ("Compounded GLP-1s"). */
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
 * Pricing — Frame 1707480582 (Figma 8200:389).
 *
 * Structure (Figma exact):
 *   8200:389  flex flex-col gap-20 items-center               (outer)
 *     8599:189  flex flex-col gap-14 items-center overflow-clip (pricing group)
 *       8599:190  Heading "Compounded GLP-1s"  Fraunces Bold 22  #0A0A0A  w=229
 *       8599:191  Pricing toggle tabs          bg #F5F3F0  h=45 p=4 gap-4 rounded-full w=290
 *         8599:192 Tab Monthly (active)  bg white  shadow 0/1/4 rgba(0,0,0,0.12)  rounded-full
 *           8599:193 Rethink SemiBold 13  #0A0A0A  leading-normal
 *         8599:194 Tab 3-Month (inactive) bg #F5F3F0  gap-10 (text+badge) rounded-full
 *           8599:195 Rethink Medium 13  #494949
 *           8599:196 SAVE $102  Rethink Bold 9  tracking 0.5  #1A804D
 *       8599:197  Pricing card  bg white  border #E5E7EB  p=18 gap=24 rounded-16 overflow-clip w=290
 *         8599:198 Card left  flex-1 flex-col gap-10 items-start
 *           8599:199 Intro pill  bg #D4F5D4  px-10 py-4 rounded-full
 *             8599:200 Rethink Bold 11  tracking 0.6  #1A804D
 *           8599:201 Price row  gap=8 items-baseline
 *             8599:202 "$149"  Plus Jakarta Bold 32  #32231D  leading-normal
 *             8599:203 "first month"  Rethink Regular 13  #494949
 *           8599:204 "Then $199/mo · Cancel anytime"  Rethink Regular 12  #494949
 *         8599:205 Card right  flex-col gap-10 items-start  (intrinsic width)
 *           8599:206..212 Three benefit rows  gap=10 items-center
 *             ✓  Rethink Bold 14  #29A659
 *             label  Rethink Medium 13  #0A0A0A
 *     8618:666  Buy now Pay later  flex gap-13 items-center justify-center w=269
 *       8618:667 "Buy now, Pay later with"  Plus Jakarta Medium 14  #32231D
 *       8618:668 Icons  gap=7 items-center  (each 26×26 rounded-7)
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
      data-figma-node="8200:389"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="Pricing"
      className="mx-auto flex w-full max-w-[326px] flex-col items-center gap-5 px-4 py-4 md:max-w-[640px] md:py-10 lg:max-w-[800px]"
    >
      {/* 8599:189 Compounded GLP-1s pricing — flex-col gap-14 items-center overflow-clip */}
      <div
        data-figma-node="8599:189"
        className="flex w-[290px] flex-col items-center gap-[14px] overflow-hidden md:w-full md:gap-6"
      >
        {/* 8599:190 Heading — Fraunces Bold 22 #0A0A0A leading-normal */}
        <h2
          data-figma-node="8599:190"
          className="m-0 w-[229px] text-center font-fraunces text-[22px] leading-normal font-bold text-heros-ink md:w-auto md:text-[32px]"
          style={{ fontVariationSettings: "'SOFT' 0, 'WONK' 1" }}
        >
          {heading}
        </h2>

        {/* 8599:191 Toggle tabs — bg #F5F3F0 h-45 p-4 gap-4 rounded-full w-290 overflow-clip */}
        <div
          role="tablist"
          data-figma-node="8599:191"
          aria-label="Pricing frequency"
          className="flex h-[45px] w-[290px] items-center gap-1 overflow-hidden rounded-full bg-[#F5F3F0] p-1 md:h-12 md:w-[400px]"
        >
          {tiers.map((t, i) => {
            const isActive = i === activeIdx;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-figma-node={i === 0 ? "8599:192" : "8599:194"}
                onClick={() => setActiveIdx(i)}
                className={`flex h-full flex-1 items-center justify-center gap-2.5 overflow-hidden rounded-full px-[18px] py-2.5 transition-shadow ${
                  isActive
                    ? "bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
                    : "bg-[#F5F3F0]"
                }`}
              >
                <span
                  className={`font-rethink text-[13px] leading-normal ${
                    isActive
                      ? "font-semibold text-heros-ink"
                      : "font-medium text-heros-secondary"
                  }`}
                >
                  {t.label}
                </span>
                {t.badgeLabel && !isActive && (
                  <span className="font-rethink text-[9px] leading-normal font-bold tracking-[0.5px] text-heros-success-deep">
                    {t.badgeLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 8599:197 Pricing card — bg white border #E5E7EB p-18 gap-24 rounded-16
            overflow-clip w=290. Flip via Framer when activeIdx changes. */}
        <motion.div
          key={active.id}
          data-figma-node="8599:197"
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="flex w-[290px] items-center gap-6 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-[18px] md:w-[460px] md:gap-10 md:p-7"
          style={{ borderRadius: 16 }}
        >
          {/* 8599:198 Card left — flex-1 flex-col gap-10 items-start */}
          <div
            data-figma-node="8599:198"
            className="flex flex-1 flex-col items-start gap-2.5"
          >
            {/* 8599:199 Intro pill — bg #D4F5D4 px-10 py-4 rounded-full */}
            <span
              data-figma-node="8599:199"
              className="inline-flex items-center rounded-full bg-heros-success-bg px-2.5 py-1"
            >
              <span
                data-figma-node="8599:200"
                className="font-rethink text-[11px] leading-normal font-bold tracking-[0.6px] whitespace-nowrap text-heros-success-deep"
              >
                {active.introBadge}
              </span>
            </span>

            {/* 8599:201 Price row — gap-8 items-baseline */}
            <div
              data-figma-node="8599:201"
              className="flex items-baseline gap-2 whitespace-nowrap"
            >
              <span
                data-figma-node="8599:202"
                className="font-jakarta text-[32px] leading-normal font-bold text-heros-body"
              >
                {active.price}
              </span>
              {active.priceSuffix && (
                <span
                  data-figma-node="8599:203"
                  className="font-rethink text-[13px] leading-normal font-normal text-heros-secondary"
                >
                  {active.priceSuffix}
                </span>
              )}
            </div>

            {/* 8599:204 Note — Rethink Regular 12 #494949 leading-normal */}
            <p
              data-figma-node="8599:204"
              className="m-0 font-rethink text-[12px] leading-normal font-normal whitespace-nowrap text-heros-secondary"
            >
              {active.note}
            </p>
          </div>

          {/* 8599:205 Card right — flex-col gap-10 items-start (intrinsic width).
              Three benefit rows, each gap=10 items-center. */}
          <ul
            data-figma-node="8599:205"
            className="m-0 flex flex-col items-start gap-2.5 p-0"
          >
            {bullets.map((b, idx) => (
              <li
                key={b}
                data-figma-node={
                  idx === 0
                    ? "8599:206"
                    : idx === 1
                      ? "8599:209"
                      : "8599:212"
                }
                className="flex items-center gap-2.5 whitespace-nowrap"
              >
                {/* ✓ — Rethink Bold 14 #29A659 (literal char per Figma 8599:207) */}
                <span
                  aria-hidden="true"
                  className="font-rethink text-[14px] leading-normal font-bold text-heros-success"
                >
                  ✓
                </span>
                <span className="font-rethink text-[13px] leading-normal font-medium text-heros-ink">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* 8618:666 Buy now Pay later row — gap-13 items-center justify-center w=269 */}
      <div
        data-figma-node="8618:666"
        className="flex w-[269px] items-center justify-center gap-[13px]"
      >
        <p
          data-figma-node="8618:667"
          className="m-0 font-jakarta text-[14px] leading-normal font-medium whitespace-nowrap text-heros-body"
        >
          {payment.label}
        </p>
        {/* 8618:668 Icons — gap-7 items-center */}
        <div
          data-figma-node="8618:668"
          className="flex items-center gap-[7px]"
        >
          {payment.icons.map((icon, idx) => (
            <div
              key={icon.alt}
              data-figma-node={idx === 0 ? "8618:669" : "8618:670"}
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
