"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type MadeHereProps = {
  /** "Made here.Trusted here." Plus Jakarta SemiBold 28/normal #32231D.
   *  Figma 8618:721 — note: no space between sentences (exact Figma copy). */
  headline: string;
  /** Body copy below the headline. Plus Jakarta Regular 14/23 #32231D
   *  tracking -0.14px. Figma 8618:722 */
  body: string;
  /** "Pharmacy Network" label, card top-left. Figma 8618:726 */
  networkLabel: string;
  /** "Active in 46 States" label, card top-right (rendered with bullet).
   *  Figma 8618:725 */
  networkValue: string;
  /** US pharmacy network map image — overflows card edges in Figma
   *  (left=-14 w=387 inside a 361-wide card). Figma 8618:724 */
  mapImage: { src: string; alt: string };
  /** Three credential pills at exact Figma positions inside the card's
   *  bottom bar (Figma 8618:729 / 8618:733 / 8618:737). */
  credentials: ReadonlyArray<{
    icon?: { src: string; alt: string };
    label: string;
  }>;
  /** Three feature rows below the card. Figma 8618:747 / 8618:750 / 8618:753 */
  features: ReadonlyArray<string>;
};

/**
 * Made Here — Group 2085665896 (Figma 8618:719).
 *
 * Mobile section, 361×594, three stacked frames:
 *   • Frame 2121453250 (8618:720) — Heading + body, top=0, h=120, gap-16
 *   • Frame 2121453251 (8618:723) — White card, top=148, h=338
 *       ├─ image 33  (8618:724)  absolute left=-14 top=30 w=387 h=205
 *       ├─ Pharmacy Network      (8618:726) left=20 top=15
 *       ├─ Active in 46 States   (8618:725) left=240 top=15 (with bullet)
 *       └─ Credentials bar       (8618:727) top=243 h=95
 *            ├─ 503A LICENSED    left=20  w=73
 *            ├─ FDA - REGISTERED left=137 w=90
 *            ├─ USP <797>        left=270 w=71
 *            └─ Vertical lines   at left=115 and left=249
 *   • Frame 8 (8618:743) — Feature checklist, top=510, h=84, gap-12
 *
 * Implemented with absolute positioning to lock to Figma pixel-for-pixel.
 * Per /wlv5-new design lock: no redesign, no improvements — exact as Figma.
 */
export default function MadeHere({
  headline,
  body,
  networkLabel,
  networkValue,
  mapImage,
  credentials,
  features,
}: MadeHereProps) {
  const checkmarkSrc = "/wlv5/icon-checkmark-circle.svg";

  return (
    <motion.section
      data-section="made-here"
      data-figma-node="8618:719"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      aria-label="Made in the U.S."
      className="w-full py-6 md:py-10"
      style={{ paddingInline: "clamp(16px, 4vw, 24px)" }}
    >
      {/* 361×594 fixed canvas wrapped in a fluid box. On viewports
          narrower than 361px the canvas scales down via CSS transform
          (container query units) so all 3 sub-frames + the map overlay
          fit without clipping. */}
      <div
        className="relative mx-auto w-full"
        style={{
          maxWidth: 361,
          aspectRatio: "361 / 594",
          containerType: "inline-size",
        }}
      ><div
        className="relative origin-top-left"
        style={{
          width: 361,
          height: 594,
          transform: "scale(min(1, calc(100cqi / 361)))",
        }}
      >
        {/* ---- Frame 2121453250 — Headline + body (8618:720) ---- */}
        <div
          data-figma-node="8618:720"
          className="absolute left-0 flex w-full flex-col items-center justify-center overflow-clip text-center"
          style={{ top: 0, height: 120, gap: 16 }}
        >
          <h2
            data-figma-node="8618:721"
            className="m-0 w-full font-jakarta font-semibold"
            style={{
              fontSize: 28,
              lineHeight: "normal",
              color: "#32231D",
            }}
          >
            {headline}
          </h2>
          <p
            data-figma-node="8618:722"
            className="m-0 w-full font-jakarta font-normal"
            style={{
              fontSize: 14,
              lineHeight: "23px",
              letterSpacing: "-0.14px",
              color: "#32231D",
            }}
          >
            {body}
          </p>
        </div>

        {/* ---- Frame 2121453251 — White card with map + credentials (8618:723) ---- */}
        <div
          data-figma-node="8618:723"
          className="absolute overflow-hidden bg-white"
          style={{
            top: 148,
            left: 5,
            width: 361,
            height: 338,
            borderRadius: 24,
            border: "1px solid #EAEAEA",
            boxShadow:
              "0 4px 24px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          {/* image 33 — overflows card on left (-14) and right (+12) */}
          <div
            data-figma-node="8618:724"
            className="absolute"
            style={{ left: -14, top: 30, width: 387, height: 205 }}
          >
            <Image
              src={mapImage.src}
              alt={mapImage.alt}
              fill
              sizes="387px"
              className="object-cover"
              priority={false}
            />
          </div>

          {/* Pharmacy Network — left label */}
          <p
            data-figma-node="8618:726"
            className="absolute m-0 font-jakarta font-medium whitespace-nowrap"
            style={{
              left: 20,
              top: 15,
              fontSize: 10,
              lineHeight: "normal",
              letterSpacing: "-0.1px",
              color: "#32231D",
            }}
          >
            {networkLabel}
          </p>

          {/* Active in 46 States — right label with bullet (list-disc) */}
          <ul
            data-figma-node="8618:725"
            className="absolute m-0 list-disc p-0 font-jakarta font-medium"
            style={{
              left: 240,
              top: 15,
              paddingLeft: 15,
              fontSize: 10,
              lineHeight: "normal",
              letterSpacing: "-0.1px",
              color: "#32231D",
            }}
          >
            <li className="whitespace-nowrap">{networkValue}</li>
          </ul>

          {/* Credentials row — Group 1321316546 (8618:727) ---- */}
          <div
            data-figma-node="8618:727"
            className="absolute"
            style={{ left: 0, top: 243, width: 361, height: 95 }}
          >
            {/* Background bar — bg-white/20 + 1px #EBEAE8 border, rounded bottom */}
            <div
              data-figma-node="8618:728"
              className="absolute inset-0"
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                border: "1px solid #EBEAE8",
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              }}
            />

            {/* Vertical divider line @ left=115 (Figma 8618:741) */}
            <div
              data-figma-node="8618:741"
              className="absolute"
              style={{
                left: 115,
                top: 0,
                width: 1,
                height: 95,
                backgroundColor: "#EBEAE8",
              }}
            />
            {/* Vertical divider line @ left=249 (Figma 8618:742) */}
            <div
              data-figma-node="8618:742"
              className="absolute"
              style={{
                left: 249,
                top: 0,
                width: 1,
                height: 95,
                backgroundColor: "#EBEAE8",
              }}
            />

            {/* 503A LICENSED — 8618:729  left=20 w=73 */}
            {credentials[0] && (
              <div
                data-figma-node="8618:729"
                className="absolute flex flex-col items-center"
                style={{ left: 20, top: 17, width: 73, gap: 10 }}
              >
                <div
                  data-figma-node="8618:730"
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 33,
                    height: 33,
                    backgroundColor: "#F6F4EF",
                  }}
                >
                  {credentials[0].icon?.src && (
                    <Image
                      src={credentials[0].icon.src}
                      alt={credentials[0].icon.alt || ""}
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  )}
                </div>
                <span
                  data-figma-node="8618:732"
                  className="text-center font-jakarta font-medium whitespace-nowrap"
                  style={{
                    fontSize: 10,
                    lineHeight: "normal",
                    color: "#28374D",
                  }}
                >
                  {credentials[0].label}
                </span>
              </div>
            )}

            {/* FDA - REGISTERED — 8618:733  left=137 w=90 */}
            {credentials[1] && (
              <div
                data-figma-node="8618:733"
                className="absolute flex flex-col items-center"
                style={{ left: 137, top: 17, width: 90, gap: 10 }}
              >
                <div
                  data-figma-node="8618:734"
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 33,
                    height: 33,
                    backgroundColor: "#F6F4EF",
                  }}
                >
                  {credentials[1].icon?.src && (
                    <Image
                      src={credentials[1].icon.src}
                      alt={credentials[1].icon.alt || ""}
                      width={16}
                      height={16}
                      className="h-[16px] w-[16px]"
                    />
                  )}
                </div>
                <span
                  data-figma-node="8618:736"
                  className="text-center font-jakarta font-medium whitespace-nowrap"
                  style={{
                    fontSize: 10,
                    lineHeight: "normal",
                    color: "#28374D",
                  }}
                >
                  {credentials[1].label}
                </span>
              </div>
            )}

            {/* USP <797> — 8618:737  left=270 w=71 */}
            {credentials[2] && (
              <div
                data-figma-node="8618:737"
                className="absolute flex flex-col items-center"
                style={{ left: 270, top: 17, width: 71, gap: 10 }}
              >
                <div
                  data-figma-node="8618:738"
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 33,
                    height: 33,
                    backgroundColor: "#F6F4EF",
                  }}
                >
                  {credentials[2].icon?.src && (
                    <Image
                      src={credentials[2].icon.src}
                      alt={credentials[2].icon.alt || ""}
                      width={16}
                      height={16}
                      className="h-[16px] w-[16px]"
                    />
                  )}
                </div>
                <span
                  data-figma-node="8618:740"
                  className="text-center font-jakarta font-medium whitespace-nowrap"
                  style={{
                    fontSize: 10,
                    lineHeight: "normal",
                    color: "#28374D",
                  }}
                >
                  {credentials[2].label}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ---- Frame 8 — Feature checklist (8618:743) ---- */}
        <div
          data-figma-node="8618:743"
          className="absolute flex flex-col items-start"
          style={{ top: 510, left: 5, width: 361, height: 84, gap: 12 }}
        >
          {features.slice(0, 3).map((f, idx) => (
            <motion.div
              key={f}
              data-figma-node={
                idx === 0 ? "8618:747" : idx === 1 ? "8618:750" : "8618:753"
              }
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="flex w-full items-center"
              style={{ gap: 7 }}
            >
              <Image
                src={checkmarkSrc}
                alt=""
                width={20}
                height={20}
                className="block h-[20px] w-[20px] shrink-0"
                aria-hidden="true"
              />
              <span
                className="font-jakarta font-medium whitespace-nowrap"
                style={{
                  fontSize: 12,
                  lineHeight: "normal",
                  letterSpacing: "-0.12px",
                  color: "#32231D",
                }}
              >
                {f}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </motion.section>
  );
}
