"use client";

import { motion } from "framer-motion";
import { ButtonLink, Feature } from "@/types";
import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface TransformProps {
  title: string;
  description: string;
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  enabled?: boolean;
  features?: Feature[];
}

/*
features = [
  "✅ 30-Day Money Back Guarantee",
  "✅ Clinically Proven Medications",
  "✅ Board-Certified Doctors",
]
*/

export default function Transform({
  title,
  description,
  primaryButton,
  secondaryButton,
  enabled = true,
  features,
}: TransformProps) {
  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      variants={headerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="transform-section py-15 w-[90%] md:w-[45%] mx-auto"
    >
      <motion.h2
        className="text-3xl text-white font-semibold leading-tight text-center"
        variants={headerItem}
      >
        {title}
      </motion.h2>

      <motion.div
        className="text-sm text-white text-center mt-4 opacity-90"
        dangerouslySetInnerHTML={{ __html: description }}
        variants={headerItem}
      ></motion.div>

      <motion.div
        className="flex align-items justify-center flex-wrap gap-3 mt-7 mb-5"
        variants={headerItem}
      >
        {primaryButton && (
          <Link
            className="flex items-center gap-2 text-white text-sm md:text-sm px-4 py-3 rounded-lg border border-transparent hover:-translate-y-0.5 transition-colors duration-200 font-bold bg-[linear-gradient(101.03deg,#22C55E_0%,#16A34A_100%)]"
            target={primaryButton.target}
            href={primaryButton.href}
          >
            {primaryButton.text}
          </Link>
        )}
        {secondaryButton && (
          <Link
            className="flex items-center gap-2 text-white text-sm md:text-sm px-4 py-3 rounded-lg transition-transform duration-200 hover:-translate-y-0.5 border border-white font-bold"
            target={secondaryButton.target}
            href={secondaryButton.href}
          >
            {secondaryButton.text}
          </Link>
        )}
      </motion.div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex items-center justify-center flex-wrap gap-3 mt-2"
      >
        {features.map((feature, i) => (
          <motion.span
            className="text-white text-xs"
            key={i}
            variants={fadePop}
          >
            {feature.icon && (
              <StrapiImage
                url={feature.icon.url}
                alternativeText={feature.text}
              />
            )}
            {feature.text}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
