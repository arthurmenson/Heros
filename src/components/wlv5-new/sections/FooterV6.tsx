"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export type FooterV6Props = {
  /** Decorative heros-wordmark SVG fill at the top (Figma 8782:301, 350×161) */
  wordmarkSvg: { src: string; alt: string };
  /** Decorative center seal (Figma 8200:520, ~115×115, rotated -15°) */
  centerImage: { src: string; alt: string };
  /** Optional decorative bottom image (Figma 8200:380, 100×108) */
  bottomImage?: { src: string; alt: string };
  /** Long disclaimer paragraph. Inter SemiBold 11/15. */
  disclaimer: string;
  /** 3-link nav stack (Terms / Privacy / Medical disclaimer). */
  navLinks: ReadonlyArray<{ label: string; href: string }>;
  /** Contacts section: heading + email. */
  contacts: { heading: string; email: string };
  /** Copyright line at the very bottom. */
  copyright: string;
};

/**
 * V6 Footer — Figma 8782:298 (WLV5-V6-FOOTER-REDESIGN).
 *
 * Brown gradient card (#75483A → #512C21 with 20% black overlay),
 * 20px border-radius, ~853px tall. Inside:
 *   - heros-wordmark SVG fill at the top
 *   - Decorative seal rotated -15° in the upper-middle
 *   - Horizontal divider above the nav
 *   - 3-link vertical nav stack
 *   - Long disclaimer text
 *   - Optional bottom decorative image
 *   - Contacts (heading + email)
 *   - Copyright at the very bottom
 */
export default function FooterV6({
  wordmarkSvg,
  centerImage,
  bottomImage,
  disclaimer,
  navLinks,
  contacts,
  copyright,
}: FooterV6Props) {
  return (
    <motion.footer
      data-section="footer-v6"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      aria-label="Site footer"
      className="w-full px-3 pt-6 pb-4 md:px-6 md:pt-12 md:pb-8"
    >
      <div
        className="relative h-[853px] w-full overflow-hidden rounded-[20px] md:h-auto md:min-h-[400px] md:rounded-[32px] md:px-12 md:py-16"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.2) 100%), linear-gradient(180deg, var(--color-heros-footer-from) 0%, var(--color-heros-footer-to) 100%)",
        }}
      >
        {/* Decorative wordmark SVG fill at top */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[161px]"
        >
          <Image
            src={wordmarkSvg.src}
            alt={wordmarkSvg.alt}
            width={350}
            height={161}
            sizes="350px"
            className="block h-full w-full object-cover"
            priority={false}
          />
        </div>

        {/* Decorative seal rotated -15° */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[107px] left-1/2 h-[116px] w-[116px] -translate-x-1/2 rotate-[-15deg]"
        >
          <Image
            src={centerImage.src}
            alt={centerImage.alt}
            width={232}
            height={232}
            sizes="116px"
            className="block h-full w-full object-cover"
          />
        </div>

        {/* Horizontal divider */}
        <div
          aria-hidden
          className="absolute top-[120px] right-5 left-5 h-px bg-white/20"
        />

        {/* Nav stack */}
        <nav
          aria-label="Footer"
          className="absolute top-[145px] left-5 flex w-[calc(100%-40px)] flex-col gap-3"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-rethink text-sm leading-[21px] font-medium text-white/80 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Disclaimer */}
        <p className="absolute top-[319px] left-[29px] m-0 w-[calc(100%-58px)] font-inter text-[11px] leading-[15px] font-semibold text-[#F0F0F0]">
          {disclaimer}
        </p>

        {/* Optional bottom image */}
        {bottomImage && (
          <div
            aria-hidden
            className="pointer-events-none absolute top-[444px] left-1/2 h-[108px] w-[100px] -translate-x-1/2"
          >
            <Image
              src={bottomImage.src}
              alt={bottomImage.alt}
              width={200}
              height={216}
              sizes="100px"
              className="block h-full w-full object-contain"
            />
          </div>
        )}

        {/* Contacts */}
        <div className="absolute top-[563px] left-4 flex flex-col gap-4">
          <p className="m-0 font-fraunces text-base leading-[1.4] font-medium tracking-[-0.02em] text-white opacity-60">
            {contacts.heading}
          </p>
          <a
            href={`mailto:${contacts.email}`}
            className="font-rethink text-sm leading-5 font-normal tracking-[-0.02em] text-white no-underline"
          >
            {contacts.email}
          </a>
        </div>

        {/* Copyright */}
        <p className="absolute top-[735px] left-1/2 m-0 -translate-x-1/2 font-dm-sans text-base leading-[1.4] font-normal tracking-[-0.02em] whitespace-nowrap text-[#85868D]">
          {copyright}
        </p>
      </div>
    </motion.footer>
  );
}
