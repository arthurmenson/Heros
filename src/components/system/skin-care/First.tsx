"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";
import { SkinCareFirstProps } from "@/types";

const defaultProps: SkinCareFirstProps = {
  title: "Skin Care",
  description: "Personalized treatments for wrinkles, acne, dark spots, and more—provided in partnership with the clinical expertise of Apostrophe.",
  disclaimer: "Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. Compounded drugs are not FDA-approved, and the FDA does not verify their safety, effectiveness, or quality.",
  button: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Start Comprehensive Assessment",
    target: "_blank"
  },
  mobileImage: {
    url: "/skincare.svg",
    alt: "skincare",
    width: 550,
    height: 550
  },
  desktopImage: {
    url: "/skincare.svg",
    alt: "skincare",
    width: 550,
    height: 550
  }
};

export default function First({
  title = defaultProps.title,
  description = defaultProps.description,
  disclaimer = defaultProps.disclaimer,
  button = defaultProps.button,
  mobileImage = defaultProps.mobileImage,
  desktopImage = defaultProps.desktopImage
}: SkinCareFirstProps = defaultProps) {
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
        
        {description && (
          <motion.p
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="font-bold mt-5 text-sm mb-3"
          >
            {description}
          </motion.p>
        )}

        {disclaimer && (
          <motion.p
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-5 opacity-60 text-sm mb-3"
          >
            {disclaimer}
          </motion.p>
        )}

        {button && (
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className='mb-5 w-auto'
          >
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="mt-5 mb-3 w-full"
            >
              <Link
                href={button.href}
                target={button.target || "_blank"}
                className="w-auto text-sm font-bold bg-[#3B1D14] text-white px-4 py-3 rounded-full"
              >
                {button.text}
              </Link>
            </motion.div>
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
                    className="text-7xl font-extrabold leading-tight mt-4"
                  >
                    {title}
                  </motion.h2>
                )}

                {description && (
                  <motion.p
                    variants={slideIn}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="font-bold text-lg mt-5 opacity-90 w-[85%]"
                  >
                    {description}
                  </motion.p>
                )}

                {disclaimer && (
                  <motion.p
                    variants={slideIn}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="font-medium mt-5 opacity-60 w-[85%]"
                  >
                    {disclaimer}
                  </motion.p>
                )}

                {button && (
                  <motion.div
                    variants={{ show: { transition: { staggerChildren: 0.2 } } }}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    <motion.div
                      variants={scaleIn}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.25 }}
                      className="mt-6 flex gap-4"
                    >
                      <Link
                        href={button.href}
                        target={button.target || "_blank"}
                        className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-sm rounded-full font-bold"
                      >
                        {button.text}
                      </Link>
                    </motion.div>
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
