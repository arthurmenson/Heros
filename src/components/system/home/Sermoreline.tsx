"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion , Variants} from "framer-motion";
import { SermorelineProps } from "@/types";
import { StrapiImage } from "@/components/StrapiImage";

const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};

const slideIn: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const scaleIn : Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const MotionImage = motion(StrapiImage);

const defaultProps: SermorelineProps = {
  badge: {
    text: "Trusted longevity science",
    color: "#70978F",
    bgColor: "#70978F1A"
  },
  title: "Revitalize Your Prime. Sermorelin Growth Hormone Therapy",
  mobileTitle: "Revitalize Your Energy.",
  description: "Stimulate your body's natural growth hormone production for enhanced energy, muscle tone and recovery",
  bulletPoints: [
    "Boost energy & metabolism",
    "Improve muscle mass & strength",
    "Fast recovery & sleep quality"
  ],
  mobileBulletPoints: [
    "Supports fat loss & muscle tone",
    "Enhances sleep, mood & daily energy",
    "More muscle. More drive"
  ],
  primaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Start Sermorelin Assessment",
    target: "_blank"
  },
  secondaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Learn About",
    target: "_blank"
  },
  socialProof: [
    {
      icon: "/star.svg",
      text: "4.9/5 from 5,000+ reviews",
      type: "star"
    },
    {
      text: "109 men started treatment today",
      type: "dot"
    }
  ],
  disclaimer: "*Results may vary. Prescription required. No insurance needed.",
  logo: {
    url: "/heros.svg",
    alt: "heros",
    width: 350,
    height: 100
  },
  mobileImage: {
    url: "/serm_prime_mobile.svg",
    alt: "hugginggirl",
    width: 500,
    height: 500
  },
  desktopImage: {
    url: "/serm_prime_desktop.svg",
    alt: "serm_prime_desktop",
    width: 550,
    height: 550
  }
};

export default function Sermoreline({
  badge = defaultProps.badge,
  title = defaultProps.title,
  mobileTitle = defaultProps.mobileTitle,
  description = defaultProps.description,
  bulletPoints = defaultProps.bulletPoints,
  mobileBulletPoints = defaultProps.mobileBulletPoints,
  primaryButton = defaultProps.primaryButton,
  secondaryButton = defaultProps.secondaryButton,
  socialProof = defaultProps.socialProof,
  disclaimer = defaultProps.disclaimer,
  logo = defaultProps.logo,
  mobileImage = defaultProps.mobileImage,
  desktopImage = defaultProps.desktopImage
}: SermorelineProps = defaultProps) {
  return (
    <div className="mt-20 mb-10">

      {/* ====================== MOBILE ====================== */}
      <div className="flex flex-col md:hidden w-full px-2">

        {/* Heading + desc */}
        
       {mobileTitle && (
          <motion.h2
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }} 
            className="text-2xl font-semibold leading-tight text-center"
          >
            {mobileTitle}
          </motion.h2>
        )}

        {logo && (
          <Image
            src={logo.url}
            width={logo.width || 350}
            height={logo.height || 100}
            alt={logo.alt}
            className="m-auto"
          />
        )}

        {/* IMAGE */}
        {mobileImage && (
          <MotionImage
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            src={mobileImage.url}
            alt={mobileImage.alt}
            width={mobileImage.width || 500}
            height={mobileImage.height || 500}
            className="w-full h-auto mt-5"
          />
        )}

        {/* Animated container */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="w-full shadow-lg p-3 mt-5 border-t-gray-800 rounded-2xl"
        >
          {/* Bullets */}
          {mobileBulletPoints && mobileBulletPoints.length > 0 && (
            <motion.ul variants={fadePop} className="mt-6 space-y-3">
              {mobileBulletPoints.map((text, index) => (
                <li key={index} className="flex items-center gap-2 text-sm opacity-90">
                  <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                  {text}
                </li>
              ))}
            </motion.ul>
          )}

          {/* Buttons */}
          <motion.div variants={fadePop} className="mt-5 flex flex-col gap-3 w-full">
            {primaryButton && (
              <Link
                href={primaryButton.href}
                target={primaryButton.target || "_blank"}
                className="w-full flex justify-center items-center gap-2 bg-black font-bold text-white text-sm px-4 py-3 rounded-full"
              >
                {primaryButton.text} <ArrowRight className="size-4" />
              </Link>
            )}

            {/* Gradient border */}
            {secondaryButton && (
              <Link
                href={secondaryButton.href}
                target={secondaryButton.target || "_blank"}
                className="
                  flex w-full justify-center items-center text-black text-sm px-4 py-3 font-bold opacity-60 rounded-full
                  outline
                "
              >   
                {secondaryButton.text}
              </Link>
            )}
          </motion.div>

          {/* Social Proof */}
          {socialProof && socialProof.length > 0 && (
            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              {socialProof.map((proof, index) => (
                <span key={index} className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
                  {proof.type === "star" && proof.icon && (
                    <Image src={proof.icon} alt="star" width={70} height={70} />
                  )}
                  {proof.type === "dot" && (
                    <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
                  )}
                  <span className="opacity-80">{proof.text}</span>
                </span>
              ))}
            </motion.div>
          )}

          {disclaimer && (
            <motion.div variants={{
              hidden: { opacity: 0, y: 20, scale: 0.97 },
              show: { opacity: 0.5, y: 0, scale: 1 }
            }} className="text-xs opacity-60 mt-2">
              {disclaimer}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* ====================== DESKTOP ====================== */}
      <div className="hidden md:flex items-start justify-between gap-20 shadow-md p-10 rounded-3xl border-t">

        <div className="flex-1 max-w-[550px]">
          {badge && (
            <span 
              className="inline-flex justify-center items-center gap-2 text-xs font-bold p-3 rounded-md"
              style={{ color: badge.color, backgroundColor: badge.bgColor }}
            >
              <span 
                className="inline-block w-2 h-2 rounded-full"
                style={{ backgroundColor: badge.color }}
              ></span>
              {badge.text}
            </span>
          )}

          
          {title && (
            <motion.h2
              variants={slideIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }} 
              className="mt-5 leading-[1.2] text-5xl font-semibold"
            >
              {title}
            </motion.h2>
          )}

          <p className="text-normal font-medium mt-5 opacity-60">
            Stimulate your body’s natural growth hormone production for enhanced energy, muscle tone and recovery
          </p>

          {/* Animated rows */}
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            {bulletPoints && bulletPoints.length > 0 && (
              <motion.ul variants={fadePop} className="mt-5 space-y-3">
                {bulletPoints.map((text, index) => (
                  <li key={index} className="flex items-center gap-2 opacity-90 font-semibold">
                    <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                      ✓
                    </span>
                    <span className="opacity-80">{text}</span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Buttons */}
            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              {primaryButton && (
                <Link
                  href={primaryButton.href}
                  target={primaryButton.target || "_blank"}
                  className="flex items-center gap-2 bg-black text-white px-5 py-3 text-sm rounded-full"
                >
                  {primaryButton.text} <ArrowRight className="size-4" />
                </Link>
              )}

              {secondaryButton && (
                <Link
                  href={secondaryButton.href}
                  target={secondaryButton.target || "_blank"}
                  className="
                    flex items-center gap-2 text-black text-sm px-0.5 py-0.5 rounded-full
                    bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]
                  "
                >
                  <span className="bg-white rounded-full px-6 py-2 flex items-center justify-center">
                    {secondaryButton.text}
                  </span>
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>
        

        {desktopImage && (
          <MotionImage
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            src={desktopImage.url}
            alt={desktopImage.alt}
            width={desktopImage.width || 550}
            height={desktopImage.height || 550}
            className="
              w-[550px]            /* default */
              max-w-full
              h-auto

              xl:w-[480px]         /* screens < 1280px */
              lg:w-[420px]         /* screens < 1024px */
              md:w-[360px]         /* screens < 768px */
              sm:w-[300px]         /* screens < 640px */
            " 
          />
        )}
      </div>
    </div>
  ) 
}