"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type WhyGLP1Props = {
  /** Plus Jakarta SemiBold 28 headline (Figma 8200:448) */
  headline: string;
  /** Plus Jakarta Regular 16/23 -0.16px tracking subhead (Figma 8200:449) */
  subhead: string;
  /** Center "mechanism diagram" image (Figma 8200:452) */
  centerImage: { src: string; alt: string };
  /** Four orbiting mechanism labels. Order in fixture (top→bottom) maps to:
   *    [0] top-left      (Figma 8200:464 "Reduces food cravings")
   *    [1] top-right     (Figma 8200:469 "Helps you feel full longer")
   *    [2] bottom-left   (Figma 8200:459 "Improves blood sugar response")
   *    [3] bottom-right  (Figma 8200:473 "Helps control appetite")
   */
  mechanisms: ReadonlyArray<{ label: string }>;
  /** Tinted info pill at the bottom — Figma 8200:454 */
  disclaimer?: string;
};

/**
 * Why GLP-1 Helps With Weight Loss — Figma 8200:446 / Frame 1707480614.
 *
 * Exact orbital layout. White rounded-card with shadow, center vial
 * image, 4 mechanism labels with curved dashed arrows pointing from
 * the center to each label.
 *
 * All arcs exported from Figma via scripts/export-figma-wlv5-assets.ts
 * (nodes 8200:455/460/465/470/471) — each arc is wrapped in a fixed-size
 * positioned div with the Figma rotation re-applied.
 *
 * Positions are taken directly from Figma's grid-cols-[max-content] +
 * ml/mt offsets, translated to inline style{left,top} on absolutely-
 * positioned children of the 361×555 card.
 */
export default function WhyGLP1({
  headline,
  subhead,
  centerImage,
  mechanisms,
  disclaimer,
}: WhyGLP1Props) {
  const [topLeft, topRight, bottomLeft, bottomRight] = mechanisms;

  return (
    <motion.section
      data-section="why-glp1"
      data-figma-node="8200:446"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      aria-label="Why GLP-1 helps with weight loss"
      className="flex w-full flex-col items-center gap-[34px] py-8 md:gap-12 md:py-16"
      style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
    >
      {/* Heading block — Figma 8200:447 */}
      <div className="flex w-full flex-col items-center justify-center gap-4 text-center text-heros-body md:max-w-[640px]">
        <h2 className="m-0 w-full font-jakarta text-[28px] font-semibold leading-[normal] md:text-[40px]">
          {headline}
        </h2>
        <p className="m-0 w-full font-jakarta text-[16px] leading-[23px] font-normal tracking-[-0.16px] md:text-lg md:leading-7">
          {subhead}
        </p>
      </div>

      {/* Orbital diagram — 361×555 fixed canvas wrapped in a fluid box.
          On viewports narrower than 361px the canvas scales down via CSS
          transform so the entire diagram fits without clipping. The
          aspect-ratio wrapper reserves equivalent vertical space.
          Uses container queries (cqi unit) so the scale matches the
          actual container width, not the viewport. */}
      <div
        data-figma-node="8200:450"
        className="relative w-full"
        style={{
          maxWidth: 361,
          aspectRatio: "361 / 555",
          containerType: "inline-size",
        }}
      ><div
        className="relative origin-top-left"
        style={{
          width: 361,
          height: 555,
          // Scale the entire 361-wide canvas to fit the parent's width.
          // 100cqi = 100% of the inline (horizontal) size of the nearest
          // container-type ancestor. min() clamps scale at 1 when wider
          // than 361, scales down proportionally when narrower.
          transform: "scale(min(1, calc(100cqi / 361)))",
        }}
      >
        {/* Card background — Figma 8200:451 */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-3xl border border-[#eaeaea] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07),0_1px_4px_rgba(0,0,0,0.04)]"
        />

        {/* Center vial image — Figma 8200:452 (344×491, ml=8.44 mt=64) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="absolute overflow-hidden"
          style={{
            left: "8.44px",
            top: "64px",
            width: "344px",
            height: "491px",
          }}
        >
          <Image
            src={centerImage.src}
            alt={centerImage.alt}
            width={688}
            height={982}
            sizes="344px"
            className="absolute left-0 top-0 block h-[105%] w-full max-w-none object-cover"
          />
        </motion.div>

        {/* Disclaimer pill — Figma 8200:453 (286 wide, ml=23.44 mt=475) */}
        {disclaimer && (
          <div
            className="absolute flex items-center justify-center rounded-xl bg-[#F6EFE7] px-[15px] py-2"
            style={{ left: "23.44px", top: "475px" }}
          >
            <p className="m-0 w-[286px] text-center font-jakarta text-[14px] leading-[24px] font-medium tracking-[-0.14px] text-heros-body">
              {disclaimer}
            </p>
          </div>
        )}

        {/* Arc 1 — bottom-left, rotate(-104.82deg) scaleY(-1). Figma 8200:455 */}
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{
            left: 0,
            top: "229.82px",
            width: "173.387px",
            height: "171.87px",
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ transform: "rotate(-104.82deg) scaleY(-1)" }}
          >
            <div
              className="relative"
              style={{ width: "140.141px", height: "142.274px" }}
            >
              <Image
                src="/wlv5/why-glp1-arc-1.svg"
                alt=""
                fill
                sizes="140px"
                className="block max-w-none"
              />
            </div>
          </div>
        </div>

        {/* Arc 2 — top-left, rotate(-60deg) scaleY(-1). Figma 8200:460 */}
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{
            left: "43.01px",
            top: "17.92px",
            width: "194.76px",
            height: "195.859px",
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ transform: "rotate(-60deg) scaleY(-1)" }}
          >
            <div
              className="relative"
              style={{ width: "144.477px", height: "141.476px" }}
            >
              <Image
                src="/wlv5/why-glp1-arc-2.svg"
                alt=""
                fill
                sizes="144px"
                className="block max-w-none"
              />
            </div>
          </div>
        </div>

        {/* Arc 3 — top-right, rotate(-48deg). Figma 8200:465 */}
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{
            left: "196.77px",
            top: "77.52px",
            width: "134.82px",
            height: "133.554px",
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ transform: "rotate(-48deg)" }}
          >
            <div
              className="relative"
              style={{ width: "86.465px", height: "103.565px" }}
            >
              <Image
                src="/wlv5/why-glp1-arc-3.svg"
                alt=""
                fill
                sizes="86px"
                className="block max-w-none"
              />
            </div>
          </div>
        </div>

        {/* Arc 4 — bottom-right, rotate(93.62deg). Figma 8200:470 */}
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{
            left: "274.69px",
            top: "301px",
            width: "50.925px",
            height: "70.083px",
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ transform: "rotate(93.62deg)" }}
          >
            <div
              className="relative"
              style={{ width: "67.266px", height: "46.775px" }}
            >
              <Image
                src="/wlv5/why-glp1-arc-4.svg"
                alt=""
                fill
                sizes="67px"
                className="block max-w-none"
              />
            </div>
          </div>
        </div>

        {/* Dot marker — terminus of arc 4. Figma 8200:471, rotate(-46.11) */}
        <div
          aria-hidden
          className="pointer-events-none absolute flex items-center justify-center"
          style={{
            left: "303.57px",
            top: "359.61px",
            width: "33.703px",
            height: "33.703px",
          }}
        >
          <div
            className="relative"
            style={{
              width: "23.836px",
              height: "23.836px",
              transform: "rotate(-46.11deg)",
            }}
          >
            <Image
              src="/wlv5/why-glp1-dot.svg"
              alt=""
              fill
              sizes="24px"
              className="block"
            />
          </div>
        </div>

        {/* Mechanism labels — absolute-positioned per Figma ml/mt */}
        {bottomLeft && (
          <p
            className="absolute m-0 font-jakarta text-[14px] leading-[21px] font-medium tracking-[-0.14px] text-heros-body"
            style={{ left: "24.44px", top: "387px", width: "135px" }}
          >
            {bottomLeft.label}
          </p>
        )}
        {topLeft && (
          <p
            className="absolute m-0 font-jakarta text-[14px] leading-[21px] font-medium tracking-[-0.14px] text-heros-body"
            style={{ left: "48.44px", top: "135px", width: "127px" }}
          >
            {topLeft.label}
          </p>
        )}
        {topRight && (
          <p
            className="absolute m-0 font-jakarta text-[14px] leading-[21px] font-medium tracking-[-0.14px] text-heros-body"
            style={{ left: "258.44px", top: "189px", width: "99px" }}
          >
            {topRight.label}
          </p>
        )}
        {bottomRight && (
          <p
            className="absolute m-0 font-jakarta text-[14px] leading-[21px] font-medium tracking-[-0.14px] text-heros-body"
            style={{ left: "267.44px", top: "393px", width: "90px" }}
          >
            {bottomRight.label}
          </p>
        )}
      </div>
      </div>
    </motion.section>
  );
}
