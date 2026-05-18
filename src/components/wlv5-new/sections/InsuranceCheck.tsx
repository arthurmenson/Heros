"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export type InsuranceCheckProps = {
  /** Customer photo — Figma 8200:334 (Frame-2085667765_2.avif), 334x437 */
  photo: { src: string; alt: string; width?: number; height?: number };
  /** Recoleta SemiBold 16/28 (Figma 8475:94) */
  headline: string;
  /** Rethink Sans Regular 10/16 */
  note: string;
  /** Dark pill CTA — Figma 8200:277 */
  cta: { label: string; href: string };
  /** Small grey disclaimer below the CTA */
  disclaimer: string;
};

/**
 * Insurance Check — Figma 8200:334 (customer photo) + 8475:94 (heading)
 * + 8200:274 (CTA frame).
 *
 * Customer photo at top (rounded, ~334x437), heading + 2-line note,
 * black pill CTA, small grey disclaimer.
 */
export default function InsuranceCheck({
  photo,
  headline,
  note,
  cta,
  disclaimer,
}: InsuranceCheckProps) {
  return (
    <motion.section
      data-section="insurance-check"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="Check insurance"
      className="flex w-full flex-col items-stretch gap-6 px-4 md:grid md:grid-cols-2 md:items-center md:gap-10 md:px-10 md:py-12 lg:px-16"
    >
      {/* Customer photo */}
      <div className="relative w-full overflow-hidden rounded-[5px] md:rounded-3xl">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width ?? 668}
          height={photo.height ?? 874}
          sizes="(max-width: 767px) 92vw, 668px"
          className="block h-auto w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-6 md:gap-7">
        {/* Heading + 2-line note. The accent icon (Figma 8475:95) sits
            to the left of the heading at x=28 / y=1946 in Figma — we
            render it inline as a flex sibling so it stays attached
            without absolute positioning. */}
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden
            className="mt-1 flex h-[35px] w-[34px] shrink-0 items-center justify-center"
          >
            <Image
              src="/wlv5/insurancecheck-heading-icon.svg"
              alt=""
              width={34}
              height={35}
              className="h-[35px] w-[34px]"
            />
          </span>
          <div className="flex flex-1 flex-col">
            <h2 className="m-0 font-fraunces text-[16px] leading-[28px] font-semibold tracking-[-0.46px] text-[#1A1A1A] md:text-[32px] md:leading-[40px] md:tracking-[-0.92px]">
              {headline}
            </h2>
            <p className="m-0 font-rethink text-[10px] leading-[16px] font-normal text-[#1A1A1A] md:text-base md:leading-6">
              {note}
            </p>
          </div>
        </div>

        {/* Dark pill CTA */}
        <Link
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-full items-center justify-center rounded-full bg-[#1A1A19] px-8 transition-opacity hover:opacity-95 md:h-16 md:w-fit md:px-12"
          aria-label={cta.label}
        >
          <span className="font-rethink text-base leading-6 font-bold text-white md:text-lg">
            {cta.label}
          </span>
        </Link>

        {/* Disclaimer */}
        <p className="m-0 font-rethink text-xs leading-[17px] font-normal text-[#999]">
          {disclaimer}
        </p>
      </div>
    </motion.section>
  );
}
