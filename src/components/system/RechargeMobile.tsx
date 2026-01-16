"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ButtonLink, Feature } from "@/types";
import { StrapiImage } from "@/components/system/StrapiImage";
import { staggerParent, headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface RechargeMobileProps {
  logo?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  title?: string;
  subtitle?: string;
  description?: string;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  features?: Feature[];
  buttons?: ButtonLink[];
}

const defaultProps: RechargeMobileProps = {
  logo: {
    url: "/heros.svg",
    alt: "heros",
    width: 350,
    height: 100,
  },
  title: "Recharge Your Cells.",
  subtitle: "Advanced NAD+ Therapy.",
  description:
    "Clinically proven NAD+ therapy for energy, repair, and longevity.",
  image: {
    url: "/rechargemobile.svg",
    alt: "NAD+ recharge",
    width: 350,
    height: 100,
  },
  features: [
    {text: "Increase cellular energy by up to 300%"},
    {text: "Enhanced DNA repair & cellular regeneration"},
    {text: "Supports healthy aging & longevity"},
  ],
  buttons: [
    {
      href: "https://intake.heroshealth.com/start-online-visit/ed",
      text: "Start NAD+ Assessment",
      target: "_blank",
      variant: "quaternary"
    },
    {
      href: "https://intake.heroshealth.com/start-online-visit/ed",
      text: "How NAD+ Works",
      target: "_blank",
      variant: "quinary"
    },
  ],
};

export default function RechargeMobile({
  logo = defaultProps.logo,
  title = defaultProps.title,
  subtitle = defaultProps.subtitle,
  description = defaultProps.description,
  image = defaultProps.image,
  features = defaultProps.features,
  buttons = defaultProps.buttons,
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
        <div>
          <Image
            src={logo.url}
            width={logo.width || 350}
            height={logo.height || 100}
            alt={logo.alt}
            className="m-auto"
          />
        </div>
      )}

      {/* HEADINGS */}
      {(title || subtitle || description) && (
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {title && (
            <motion.h3
              className="mt-5 font-semibold text-3xl text-center"
              variants={headerItem}
            >
              {title}
            </motion.h3>
          )}

          {subtitle && (
            <motion.h4
              className="mt-1.5 font-semibold text-lg text-center"
              variants={headerItem}
            >
              {subtitle}
            </motion.h4>
          )}

          {description && (
            <motion.p
              className="mt-3.5 text-center text-gray-500 leading-snug"
              variants={headerItem}
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      )}

      {/* HERO IMAGE — soft slide up */}
      {image && (
        <motion.div variants={fadePop}>
          <StrapiImage
            url={image.url}
            alternativeText={title}
            className="mx-auto max-w-[400px] mt-6 w-full h-auto"
          />
        </motion.div>
      )}

      {/* BENEFITS LIST — stagger fadePop */}
      {features && (
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 space-y-3"
        >
          {features.map((feature, index) => (
            <motion.li
              key={index}
              variants={fadePop}
              className="flex items-center gap-2 font-bold opacity-70"
            >
              {feature.icon && (
                <StrapiImage
                  url={feature.icon.url}
                  alternativeText={feature.text}
                />
              )}
              {feature.text}
            </motion.li>
          ))}
        </motion.ul>
      )}

      {/* BUTTONS */}
      {buttons.length && (
        <div className="mt-8 flex flex-col gap-3 w-full">
          {buttons.map((button, index) => {
            let className = "";
            switch (button.variant) {
              case "primary":
                className =
                  "w-full flex justify-center items-center gap-2 bg-black font-bold text-white text-sm px-4 py-3 rounded-full";
                break;
              case "secondary":
                className =
                  "flex items-center gap-2 font-bold text-white text-xs md:text-sm px-4 py-2 rounded-full hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200 bg-[#70978F]";
                break;
              case "tertiary":
                className =
                  "flex w-full justify-center items-center text-black text-sm px-4 py-3 font-bold opacity-60 rounded-full outline";
                break;
              case "quaternary":
                className =
                  "shadow-sm w-full flex justify-center items-center gap-2 bg-[#BD8A56] text-white text-normal px-4 py-4 font-bold rounded-full";
                break;
              case "quinary":
                className =
                  "flex w-full justify-center items-center text-gray-500 text-normal px-4 py-4 font-bold rounded-full outline";
                break;
            }
            return (
              <Link
                key={index}
                href={button.href}
                target={button.target || "_blank"}
                className={className}
              >
                {button.text}
              </Link>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
