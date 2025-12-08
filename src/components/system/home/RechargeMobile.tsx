"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RechargeMobileProps } from "@/types";

const fadePop: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45 }
  }
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 }
  }
};

const staggerParent: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const defaultProps: RechargeMobileProps = {
  logo: {
    url: "/heros.svg",
    alt: "heros",
    width: 350,
    height: 100
  },
  title: "Recharge Your Cells.",
  subtitle: "Advanced NAD+ Therapy.",
  description: "Clinically proven NAD+ therapy for energy, repair, and longevity.",
  image: {
    url: "/rechargemobile.svg",
    alt: "NAD+ recharge",
    width: 350,
    height: 100
  },
  bulletPoints: [
    "Increase cellular energy by up to 300%",
    "Enhanced DNA repair & cellular regeneration",
    "Supports healthy aging & longevity"
  ],
  primaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Start NAD+ Assessment",
    target: "_blank"
  },
  secondaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "How NAD+ Works",
    target: "_blank"
  }
};

export default function RechargeMobile({
  logo = defaultProps.logo,
  title = defaultProps.title,
  subtitle = defaultProps.subtitle,
  description = defaultProps.description,
  image = defaultProps.image,
  bulletPoints = defaultProps.bulletPoints,
  primaryButton = defaultProps.primaryButton,
  secondaryButton = defaultProps.secondaryButton
}: RechargeMobileProps = defaultProps) {
  return (
    <motion.div
      className="w-full md:hidden px-2"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={staggerParent}
    >
      {/* LOGO */}
      {logo && (
        <motion.div variants={fadePop}>
          <Image
            src={logo.url}
            width={logo.width || 350}
            height={logo.height || 100}
            alt={logo.alt}
            className="m-auto"
          />
        </motion.div>
      )}

      {/* HEADINGS */}
      {title && (
        <motion.h3 variants={fadePop} className="mt-5 font-semibold text-3xl text-center">
          {title}
        </motion.h3>
      )}

      {subtitle && (
        <motion.h4 variants={fadePop} className="mt-1.5 font-semibold text-lg text-center">
          {subtitle}
        </motion.h4>
      )}

      {description && (
        <motion.p
          variants={fadePop}
          className="mt-3.5 text-center text-gray-500 leading-snug"
        >
          {description}
        </motion.p>
      )}

      {/* HERO IMAGE — soft slide up */}
      {image && (
        <motion.div variants={slideUp}>
          <Image
            src={image.url}
            width={image.width || 350}
            height={image.height || 100}
            alt={image.alt}
            className="mx-auto mt-6 w-full h-auto"
          />
        </motion.div>
      )}

      {/* BENEFITS LIST — stagger fadePop */}
      {bulletPoints && bulletPoints.length > 0 && (
        <motion.ul variants={staggerParent} className="mt-14 space-y-3">
          {bulletPoints.map((text, index) => (
          <motion.li
            key={index}
            variants={fadePop}
            className="flex items-center gap-2 font-bold opacity-70"
          >
            <span className="w-4 h-4 rounded-full bg-[#BD8A56] text-white flex items-center justify-center text-[10px]">
              ✓
            </span>
            {text}
          </motion.li>
          ))}
        </motion.ul>
      )}

      {/* BUTTONS — still animated, TS-safe */}
      <motion.div
        variants={staggerParent}
        className="mt-8 flex flex-col gap-3 w-full"
      >
        {primaryButton && (
          <motion.div variants={fadePop}>
            <Link
              href={primaryButton.href}
              target={primaryButton.target || "_blank"}
              className="shadow-sm w-full flex justify-center items-center gap-2 bg-[#BD8A56] text-white text-normal px-4 py-4 font-bold rounded-full"
            >
              {primaryButton.text} <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        )}

        {secondaryButton && (
          <motion.div variants={fadePop}>
            <Link
              href={secondaryButton.href}
              target={secondaryButton.target || "_blank"}
              className="
                flex w-full justify-center items-center text-gray-500 text-normal px-4 py-4 font-bold rounded-full outline
              "
            >
              {secondaryButton.text}
            </Link>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
