"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { WeightLossFirstProps } from "@/types";

export const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};

export const slideIn: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

export const scaleIn : Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

export const scaleInText : Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 0.6,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

export const MotionImage = motion(Image);

const defaultProps: WeightLossFirstProps = {
  title: "Transform Your Body with Medical-Grade Weight Loss",
  bulletPoints: [
    "Board-certified physicians create your personalized plan",
    "Clinically proven medications tailored to your health profile",
    "Ongoing support and monitoring throughout your journey"
  ],
  disclaimer: "Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. Compounded drugs are not FDA- approved, and the FDA does not verify their safety, effectiveness, or quality.",
  clinicalNote: "Clinical studies show patients lose an average of 15-22% of their body weight when combining prescribed medications with lifestyle coaching over 6 months.",
  primaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/sematirzintake",
    text: "Start Your Journey",
    target: "_blank"
  },
  secondaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/sematirzintake",
    text: "Check Eligibility",
    target: "_blank"
  },
  mobileImage: {
    url: "/weightlossgirl.svg",
    alt: "weightlossgirl",
    width: 550,
    height: 550
  },
  desktopImage: {
    url: "/weightlossgirl.svg",
    alt: "weightlossgirl",
    width: 550,
    height: 550
  }
};

export default function First({
  title = defaultProps.title,
  bulletPoints = defaultProps.bulletPoints,
  disclaimer = defaultProps.disclaimer,
  clinicalNote = defaultProps.clinicalNote,
  primaryButton = defaultProps.primaryButton,
  secondaryButton = defaultProps.secondaryButton,
  mobileImage = defaultProps.mobileImage,
  desktopImage = defaultProps.desktopImage
}: WeightLossFirstProps = defaultProps) {
  return (
    <div className="w-full mt-10 mb-20">

      {/* ========================= MOBILE ========================= */}
      <div className="flex flex-col md:hidden w-full px-2">
        {title && (
          <motion.h2
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }} 
            className="text-3xl font-semibold leading-tight"
          >
            {title}
          </motion.h2>
        )}
          {bulletPoints && bulletPoints.length > 0 && (
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.2 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.ul variants={fadePop} className="mt-6 mb-3 space-y-3">
                {bulletPoints.map((t, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm opacity-100">
                    <Image width={15} height={15} src="/greencheck.svg" alt="greencheck" />
                    {t}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          )}
          {disclaimer && (
            <motion.div
              variants={slideIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }} 
              className="text-sm mt-4 opacity-60"
            >
              {disclaimer}
            </motion.div>
          )}
          {primaryButton && secondaryButton && (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="flex flex-wrap gap-3 mt-5 mb-5"
            >
              <Link
                className="flex items-center gap-2 bg-black text-white text-sm md:text-sm px-4 py-3 rounded-full outline hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                target={primaryButton.target || "_blank"}
                href={primaryButton.href}
              >
                {primaryButton.text}
              </Link>

              <Link
                className="
                  flex items-center gap-2 text-black text-sm md:text-sm px-4 py-3 rounded-full 
                  transition-transform duration-200 hover:-translate-y-0.5 outline
                "
                target={secondaryButton.target || "_blank"}
                href={secondaryButton.href}
              >
                {secondaryButton.text}
              </Link>
            </motion.div>
          )}
          {clinicalNote && (
            <motion.div
              variants={scaleInText}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="text-xs opacity-60 mt-2 mb-4"
            >
              {clinicalNote}
            </motion.div>
          )}

        {/* Masonry grid */}
        {mobileImage && (
          <MotionImage
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            src={mobileImage.url}
            alt={mobileImage.alt}
            width={mobileImage.width || 550}
            height={mobileImage.height || 550}
         className="
           w-[550px]            /* default */
           max-w-full
           h-auto
       
           xl:w-[480px]         /* screens < 1280px */
           lg:w-[420px]         /* screens < 1024px */
           md:w-[360px]         /* screens < 768px */
           sm:w-[300px]         /* screens < 640px */
           "
       />)}
      </div>

      {/* ========================= DESKTOP ========================= */}
      <div className="hidden md:flex gap-25">
        {/* Right content 50% */}
        <div className="flex-1 max-w-[70%] xl:max-w-[50%]">       
          {title && (
            <motion.h2
              variants={slideIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }} 
              className="text-6xl font-extrabold leading-tight mt-4"
            >
              {title}
            </motion.h2>
          )}
          {bulletPoints && bulletPoints.length > 0 && (
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.2 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.ul variants={fadePop} className="mt-6 mb-5 space-y-3">
                {bulletPoints.map((t, i) => (
                  <li key={i} className="flex items-center gap-2 opacity-100">
                    <Image width={15} height={15} src="/greencheck.svg" alt="greencheck" />
                    {t}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          )}
         
          {disclaimer && (
            <motion.div
              variants={slideIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }} 
              className="text-sm opacity-60 ml-5"
            >
              {disclaimer}
            </motion.div>
          )}
          {primaryButton && secondaryButton && (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }} 
              className="flex flex-wrap gap-3 mt-4 mb-4"
            >
              <Link
                className="flex items-center gap-2 bg-black text-white text-xs md:text-sm px-4 py-3 rounded-full outline hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                target={primaryButton.target || "_blank"}
                href={primaryButton.href}
              >
                {primaryButton.text}
              </Link>

              <Link
                className="
                  flex items-center gap-2 text-black text-xs md:text-sm px-4 py-3 rounded-full 
                  transition-transform duration-200 hover:-translate-y-0.5 outline
                "
                target={secondaryButton.target || "_blank"}
                href={secondaryButton.href}
              >
                {secondaryButton.text}
              </Link>
            </motion.div>
          )}
          {clinicalNote && (
            <motion.div
              variants={scaleInText}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }} 
              className="text-sm opacity-60 mt-0"
            >
              *{clinicalNote}
            </motion.div>
          )}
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
       />)}
      </div>
    </div>
  );
}
