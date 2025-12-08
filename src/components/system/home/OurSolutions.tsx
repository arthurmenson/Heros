"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { OurSolutionsProps } from "@/types";

/* ---------------------- ANIMATIONS ---------------------- */
const fadePop: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

/* ----------------------------------------------------------
   MOBILE CARD STYLES + BORDER COLORS
----------------------------------------------------------- */
const mobileButtons = [
  { bg: "bg-[#70978F]", border: "border-[#70978F]" },
  { bg: "bg-[#829AA8]", border: "border-[#829AA8]" },
  { bg: "bg-gradient-to-r from-[#C4A084] to-[#7D662E]", border: "border-[#7D662E]" },
  { bg: "bg-[#829AA8]", border: "border-[#829AA8]" },
  { bg: "bg-[#3D3D3D]", border: "border-[#3D3D3D]" },
  { bg: "bg-gradient-to-r from-[#56483E] to-[#884747]", border: "border-[#884747]" }
];

/* ----------------------------------------------------------
   DESKTOP CARD STYLES + BORDER COLORS
----------------------------------------------------------- */
const desktopButtons = [
  { bg: "bg-[#B8C9A8]", border: "border-[#B8C9A8]" }, 
  { bg: "bg-[#4A90B8]", border: "border-[#4A90B8]" },  
  { bg: "bg-gradient-to-r from-[#E6B591] to-[#E8A5A5]", border: "border-[#E8A5A5]" },
  { bg: "bg-gradient-to-r from-[#C4A084] to-[#B8860B]", border: "border-[#B8860B]" }
];

const defaultProps: OurSolutionsProps = {
  title: "Our Solutions",
  description: "Personalized healthcare solutions backed by science and delivered with care",
  mobileCards: [
    {
      title: "Weight Loss",
      text: "Clinically proven GLP-1 treatments for weight loss.",
      img: "/solutionsimg1.svg",
      buttonBg: mobileButtons[0].bg,
      buttonBorder: mobileButtons[0].border
    },
    {
      title: "Sexual Health",
      text: "Discreet ED treatments delivered to your door.",
      img: "/solutionsimg2.svg",
      buttonBg: mobileButtons[1].bg,
      buttonBorder: mobileButtons[1].border
    },
    {
      title: "Vitality Boost",
      text: "Advanced therapies for healthy aging and vitality.",
      img: "/solutionsimg3.svg",
      buttonBg: mobileButtons[2].bg,
      buttonBorder: mobileButtons[2].border
    },
    {
      title: "Peptides",
      text: "Targeted peptide therapies for energy and performance.",
      img: "/solutionsimg4.svg",
      buttonBg: mobileButtons[3].bg,
      buttonBorder: mobileButtons[3].border
    },
    {
      title: "Hair Regrowth",
      text: "Restore confidence with proven hair regrowth treatments.",
      img: "/solutionsimg5.svg",
      buttonBg: mobileButtons[4].bg,
      buttonBorder: mobileButtons[4].border
    },
    {
      title: "Skin Care",
      text: "Professional skincare for clear, healthy skin.",
      img: "/solutionsimg6.svg",
      buttonBg: mobileButtons[5].bg,
      buttonBorder: mobileButtons[5].border
    }
  ],
  desktopCards: [
    {
      title: "Hair Regrowth",
      text: "Restore confidence with proven hair regrowth treatments",
      img: "/solutionsimg5.svg",
      buttonBg: desktopButtons[0].bg,
      buttonBorder: desktopButtons[0].border
    },
    {
      title: "Peptides",
      text: "Targeted peptide therapies for energy and performance",
      img: "/solutionsimg4.svg",
      buttonBg: desktopButtons[1].bg,
      buttonBorder: desktopButtons[1].border
    },
    {
      title: "Skin Care",
      text: "Professional skincare for clear, healthy skin",
      img: "/solutionsimg6.svg",
      buttonBg: desktopButtons[2].bg,
      buttonBorder: desktopButtons[2].border
    },
    {
      title: "NAD+",
      text: "Advanced supplements for healthy aging and vitality",
      img: "/solutionsimg3.svg",
      buttonBg: desktopButtons[3].bg,
      buttonBorder: desktopButtons[3].border
    }
  ],
  bottomSection: {
    badge: {
      text: "Healthcare Reimagined",
      color: "#70978F",
      bgColor: "white"
    },
    title: "Your Health, Simplified",
    description: "Access board-certified physicians, personalized treatments, and premium medications — all from the comfort of your home.",
    primaryButton: {
      href: "/",
      text: "Get Started"
    },
    secondaryButton: {
      href: "/",
      text: "Learn More"
    },
    image: {
      url: "/healthsimplified.png",
      alt: "healthsimplified",
      width: 850,
      height: 850
    }
  }
};

const slideIn: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const MotionImage = motion(Image);


const scaleIn : Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};



export default function OurSolution({
  title = defaultProps.title,
  description = defaultProps.description,
  mobileCards = defaultProps.mobileCards,
  desktopCards = defaultProps.desktopCards,
  bottomSection = defaultProps.bottomSection
}: OurSolutionsProps = defaultProps) {
  return (
    <div className="mt-20 w-full">

      {/* ---------------- HEADER ---------------- */}
      <div>
        {title && (
          <h4 className="text-center font-bold text-3xl">{title}</h4>
        )}
        {description && (
          <p className="text-center mt-3 text-gray-500 font-medium">
            {description}
          </p>
        )}
      </div>

      {/* ---------------- MOBILE GRID ---------------- */}
      {mobileCards && mobileCards.length > 0 && (
        <motion.div
          className="md:hidden grid grid-cols-2 gap-4 px-3 mt-10"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {mobileCards.map((card, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className={`bg-white rounded-2xl shadow-sm overflow-hidden border-b-3 ${card.buttonBorder || mobileButtons[i]?.border || ""} 
              transition-all duration-300 hover:-translate-y-2 hover:shadow-xl p-1`}
          >
            <Image
              src={card.img}
              alt={card.title}
              width={400}
              height={300}
              className="w-full h-auto rounded-t-2xl"
            />

            {/* Added padding like desktop */}
            <div className="p-4 pb-6">
              <h4 className="font-semibold">{card.title}</h4>
              <p className="text-xs mt-1 opacity-70 leading-tight">{card.text}</p>

              {/* ACTION BUTTON */}
              <button
                className={`${card.buttonBg || mobileButtons[i]?.bg || ""} w-full text-white text-[0.50rem] py-2.5 rounded-full font-semibold mt-4`}
              >
                Explore Solutions →
              </button>
            </div>
          </motion.div>
          ))}
        </motion.div>
      )}

      {/* ---------------- DESKTOP GRID ---------------- */}
      {desktopCards && desktopCards.length > 0 && (
        <motion.div
          className="hidden md:grid grid-cols-4 gap-6 mt-14 px-5"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {desktopCards.map((card, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className={`rounded-4xl bg-white shadow-sm overflow-hidden p-3 border-b-4 ${card.buttonBorder || desktopButtons[i]?.border || ""}
              transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl`}
          >
            <Image
              src={card.img}
              alt={card.title}
              width={750}
              height={500}
              className="w-full h-auto"
            />

            <div className="p-5 flex flex-col justify-between h-[220px]">
              <div>
                <h3 className="font-bold text-lg">{card.title}</h3>
                <p className="text-sm mt-2 opacity-70">{card.text}</p>
              </div>

              <button
                className={`${card.buttonBg || desktopButtons[i]?.bg || ""} text-white py-2 rounded-full font-semibold w-full`}
              >
                Learn More
              </button>
            </div>
          </motion.div>
          ))}
        </motion.div>
      )}

      {bottomSection && (
        <div className="mt-20 bg-[#ADC9C4] rounded-3xl px-6 py-12 md:px-20 md:py-20">
          {/* Top Badge */}
          {bottomSection.badge && (
            <div className="w-full flex justify-center mb-5">
              <span 
                className="inline-flex justify-center items-center gap-2 text-[10px] md:text-xs px-3 py-2 md:p-3 rounded-md font-bold"
                style={{ color: bottomSection.badge.color, backgroundColor: bottomSection.badge.bgColor }}
              >
                <span 
                  className="inline-block w-2 h-2 rounded-full"
                  style={{ backgroundColor: bottomSection.badge.color }}
                ></span>
                {bottomSection.badge.text}
              </span>
            </div>
          )}

          {/* Headline */}
          {bottomSection.title && (
            <h4 className="text-2xl md:text-4xl text-center text-gray-800 font-extrabold leading-snug md:leading-tight">
              {bottomSection.title.split(' ').map((word, i, arr) => (
                word === 'Simplified' ? (
                  <span key={i} className="text-white">{word}{i < arr.length - 1 ? ' ' : ''}</span>
                ) : (
                  <span key={i}>{word}{i < arr.length - 1 ? ' ' : ''}</span>
                )
              ))}
            </h4>
          )}

          {/* Paragraph */}
          {bottomSection.description && (
            <p className="text-center mt-4 font-bold text-gray-700 text-sm md:text-base px-2 md:px-5 leading-relaxed">
              {bottomSection.description.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < bottomSection.description!.split('\n').length - 1 && <br className="hidden md:block" />}
                </span>
              ))}
            </p>
          )}

          {/* Buttons */}
          <div className="mt-6 flex md:flex-row items-center justify-center gap-2 md:gap-3">
            {bottomSection.primaryButton && (
              <Link
                className="py-3 px-6 rounded-full bg-black text-white font-bold text-center text-sm w-full md:w-auto"
                href={bottomSection.primaryButton.href}
              >
                {bottomSection.primaryButton.text}
              </Link>
            )}

            {bottomSection.secondaryButton && (
              <Link
                className="py-3 px-6 rounded-full bg-transparent text-gray-700 border border-[#E5E7EB] font-bold text-center text-sm w-full md:w-auto"
                href={bottomSection.secondaryButton.href}
              >
                {bottomSection.secondaryButton.text}
              </Link>
            )}
          </div>

          {/* Image Responsive */}
          {bottomSection.image && (
            <MotionImage
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              src={bottomSection.image.url}
              alt={bottomSection.image.alt}
              width={bottomSection.image.width || 850}
              height={bottomSection.image.height || 850}
              className="mt-10 md:mt-12 w-full h-auto max-w-[500px] md:max-w-full mx-auto"
            />
          )}
        </div>
      )}

    </div>
  );
}
