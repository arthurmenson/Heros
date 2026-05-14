"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge, ButtonLink, Image as ImageType } from "@/types";
import { getStrapiMedia, StrapiImage } from "@/components/system/StrapiImage";
import {
  fadePop,
  headerContainer,
  headerItem,
  stagger,
  bottomSectionContainer,
  bottomSectionItem,
} from "@/lib/motions";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';
import "swiper/css";

/* ----------------------------------------------------------
   MOBILE CARD STYLES + BORDER COLORS
----------------------------------------------------------- */
const mobileButtons = [
  { bg: "bg-[#70978F]", border: "border-[#70978F]" },
  { bg: "bg-[#829AA8]", border: "border-[#829AA8]" },
  {
    bg: "bg-gradient-to-r from-[#C4A084] to-[#7D662E]",
    border: "border-[#7D662E]",
  },
  { bg: "bg-[#829AA8]", border: "border-[#829AA8]" },
  { bg: "bg-[#3D3D3D]", border: "border-[#3D3D3D]" },
  {
    bg: "bg-gradient-to-r from-[#56483E] to-[#884747]",
    border: "border-[#884747]",
  },
];

export interface OurSolutionsProps {
  title?: string;
  description?: string;
  mobileCards?: Array<{
    title: string;
    text: string;
    img?: ImageType;
    buttonBg?: string;
    buttonBorder?: string;
    button?: ButtonLink;
  }>;
  bottomSection?: {
    badge?: Badge;
    title?: string;
    description?: string;
    buttons?: ButtonLink[];
    image?: ImageType;
  };
}

const defaultProps: OurSolutionsProps = {
  title: "Our Solutions",
  description:
    "Personalized healthcare solutions backed by science and delivered with care",
  mobileCards: [
    {
      title: "Weight Loss",
      text: "Clinically proven GLP-1 treatments for weight loss.",
      buttonBg: mobileButtons[0].bg,
      buttonBorder: mobileButtons[0].border,
    },
    {
      title: "Sexual Health",
      text: "Discreet ED treatments delivered to your door.",
      buttonBg: mobileButtons[1].bg,
      buttonBorder: mobileButtons[1].border,
    },
    {
      title: "Vitality Boost",
      text: "Advanced therapies for healthy aging and vitality.",
      buttonBg: mobileButtons[2].bg,
      buttonBorder: mobileButtons[2].border,
    },
    {
      title: "Peptides",
      text: "Targeted peptide therapies for energy and performance.",
      buttonBg: mobileButtons[3].bg,
      buttonBorder: mobileButtons[3].border,
    },
    {
      title: "Hair Regrowth",
      text: "Restore confidence with proven hair regrowth treatments.",
      buttonBg: mobileButtons[4].bg,
      buttonBorder: mobileButtons[4].border,
    },
    {
      title: "Skin Care",
      text: "Professional skincare for clear, healthy skin.",
      buttonBg: mobileButtons[5].bg,
      buttonBorder: mobileButtons[5].border,
    },
  ],
  bottomSection: {
    badge: {
      text: "Healthcare Reimagined",
      color: "#70978F",
      bgColor: "white",
    },
    title: "Your Health, Simplified",
    description:
      "Access board-certified physicians, personalized treatments, and premium medications — all from the comfort of your home.",
    buttons: [
      {
        href: "/",
        text: "Get Started",
        variant: "primary",
      },
      {
        href: "/",
        text: "Learn More",
        variant: "secondary",
      },
    ],
    image: {
      url: "/healthsimplified.png",
      alternativeText: "healthsimplified",
      width: 850,
      height: 850,
    },
  },
};

export default function OurSolutions({
  title,
  description,
  mobileCards,
  bottomSection,
}: OurSolutionsProps = defaultProps) {
  return (
    <div className="mt-20 w-full">
      {title && (
        <>
          {/* ---------------- HEADER ---------------- */}
          <motion.div
            variants={headerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {title && (
              <motion.h4
                className="text-center font-bold text-3xl"
                variants={headerItem}
              >
                {title}
              </motion.h4>
            )}
            {description && (
              <motion.p
                className="text-center mt-3 text-gray-500 font-medium"
                variants={headerItem}
              >
                {description}
              </motion.p>
            )}
          </motion.div>

          {/* ---------------- RESPONSIVE CAROUSEL ---------------- */}
          {mobileCards && mobileCards.length > 0 && (
            <motion.div
              className="mt-10 px-3"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Swiper
                spaceBetween={20}
                slidesPerView={1}
                loop={true}
                modules={[Autoplay]}
                autoplay={{ delay: 4000 }}
                breakpoints={{
                  576: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                }}
              >
                {mobileCards.map((card, i) => (
                  <SwiperSlide key={card.title || `card-${i}`}>
                    <motion.div
                      variants={fadePop}
                      className={`bg-white rounded-2xl shadow-sm overflow-hidden border-b-3 ${mobileButtons[i]?.border || ""
                        } p-1`}
                    >
                      {card.img && (
                        <div className="p-4">
                          <StrapiImage
                            url={card.img.url}
                            alternativeText={card.title}
                            className="w-full h-[250px] rounded-[16px] object-cover"
                          />
                        </div>
                      )}

                      <div className="p-4 pb-6">
                        <h4 className="font-semibold">{card.title}</h4>
                        <p className="text-xs mt-1 opacity-70 leading-tight">
                          {card.text}
                        </p>

                        {card.button && (
                          <Link
                            className={`${mobileButtons[i]?.bg || ""
                              } transition-all duration-300 hover:-translate-y-1 block w-full text-white py-2.5 rounded-full font-semibold mt-4 text-center`}
                            href={card.button.href}
                            title={card.button.text}
                          >
                            {card.button.text}
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>
          )}
        </>
      )}

      {bottomSection && (
        <motion.div
          className="mt-20 bg-[#D6E0DE] rounded-3xl px-6 py-12 md:px-20 md:py-20"
          variants={bottomSectionContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Bottom Section Content */}
          {bottomSection.badge && (
            <motion.div
              className="w-full flex justify-center mb-5"
              variants={bottomSectionItem}
            >
              <span
                className="inline-flex justify-center items-center gap-2 text-[10px] md:text-xs px-3 py-2 md:p-3 rounded-md font-bold"
                style={{
                  color: bottomSection.badge.color,
                  backgroundColor: bottomSection.badge.bgColor,
                }}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full"
                  style={{ backgroundColor: bottomSection.badge.color }}
                ></span>
                {bottomSection.badge.text}
              </span>
            </motion.div>
          )}

          {bottomSection.title && (
            <motion.h4
              className="text-2xl md:text-4xl text-center text-gray-800 font-extrabold leading-snug md:leading-tight"
              variants={bottomSectionItem}
            >
              {bottomSection.title.split(" ").map((word, i, arr) =>
                word === "Simplified" ? (
                  <span key={i} className="text-white">
                    {word}
                    {i < arr.length - 1 ? " " : ""}
                  </span>
                ) : (
                  <span key={i}>
                    {word}
                    {i < arr.length - 1 ? " " : ""}
                  </span>
                )
              )}
            </motion.h4>
          )}

          {bottomSection.description && (
            <motion.p
              className="text-center mt-4 font-bold text-gray-700 text-sm md:text-base px-2 md:px-5 leading-relaxed"
              variants={bottomSectionItem}
            >
              {bottomSection.description.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < bottomSection.description!.split("\n").length - 1 && (
                    <br className="hidden md:block" />
                  )}
                </span>
              ))}
            </motion.p>
          )}

          {bottomSection?.buttons?.length && (
            <motion.div
              className="mt-6 flex md:flex-row items-center justify-center gap-2 md:gap-3"
              variants={bottomSectionItem}
            >
              {bottomSection.buttons.map((button, index) => {
                let className = "";
                switch (button.variant) {
                  case "primary":
                    className =
                      "py-3 px-6 rounded-full bg-black text-white font-bold text-center text-sm w-full md:w-auto hover:bg-[#ca8e8e] transition-all";
                    break;
                  case "secondary":
                    className =
                      "py-3 px-6 rounded-full bg-transparent border border-white text-[#1A1A1A] hover:bg-[#ca8e8e] hover:border-[#ca8e8e] hover:text-white font-bold text-center text-sm w-full md:w-auto transition-all";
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
            </motion.div>
          )}

          {bottomSection.image && getStrapiMedia(bottomSection.image.url) && (
            <motion.div variants={bottomSectionItem}>
              <StrapiImage
                url={bottomSection.image.url}
                alternativeText={bottomSection.image.alternativeText}
                className="mt-10 md:mt-12 w-full h-auto max-w-[500px] md:max-w-full mx-auto"
              />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
