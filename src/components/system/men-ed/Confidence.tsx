"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";
import { MenEDConfidenceProps } from "@/types";

const defaultProps: MenEDConfidenceProps = {
  title: "Reclaim Your Confidence with Discreet ED Treatment.",
  description: "Clinically proven ED treatment prescribed online. Discreet delivery to your door.",
  button: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Start Comprehensive Assessment",
    target: "_blank"
  },
  images: [
    { url: "/confidence1.svg", alt: "c1", width: 300, height: 300, label: "Mens ED" },
    { url: "/confidence2.svg", alt: "c2", width: 300, height: 300 },
    { url: "/confidence3.svg", alt: "c3", width: 300, height: 300 }
  ]
};

export default function Confidence({
  title = defaultProps.title,
  description = defaultProps.description,
  button = defaultProps.button,
  images = defaultProps.images
}: MenEDConfidenceProps = defaultProps) {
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
            {title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < title.split('\n').length - 1 && <br />}
              </span>
            ))}
          </motion.h2>
        )}
        
        {description && (
          <motion.p
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }} 
            className="font-bold mt-5 text-sm md:rte mb-3"
          >
            {description}
          </motion.p>
        )}

        {button && (
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="mt-5 mb-3 w-full">
              <Link
                href={button.href}
                target={button.target || "_blank"}
                className="w-auto text-sm font-bold bg-[#3B1D14] text-white px-4 py-3 rounded-full"
              >
                {button.text}
              </Link>
            </div>
          </motion.div>
        )}

        {/* Masonry grid */}
        {images && images.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-4">
            {images.map((img, index) => (
              index === 0 ? (
                <div key={index} className='rounded-xl w-full h-auto row-span-2'>
                  <MotionImage
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    src={img.url}
                    alt={img.alt}
                    width={img.width || 300}
                    height={img.height || 300}
                    className="rounded-xl w-full h-auto row-span-2"
                  />
                  {img.label && (
                    <p className="text-center font-bold text-sm opacity-80 mt-4">{img.label}</p>
                  )}
                </div>
              ) : (
                <MotionImage
                  key={index}
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  src={img.url}
                  alt={img.alt}
                  width={img.width || 300}
                  height={img.height || 300}
                  className="rounded-xl w-full h-auto"
                />
              )
            ))}
          </div>
        )}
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
                    {title.split('\n').map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < title.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </motion.h2>
                )}

                {description && (
                  <motion.p
                    variants={slideIn}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="font-bold mt-5 opacity-90 w-[85%]"
                  >
                    {description}
                  </motion.p>
                )}

                {button && (
                  <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                  >
                    <div className="mt-6 flex gap-4">
                      <Link
                        href={button.href}
                        target={button.target || "_blank"}
                        className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-sm rounded-full font-bold"
                      >
                        {button.text}
                      </Link>
                    </div>
                  </motion.div>
                )}
        </div>

        {/* XL AND UP — full 3-image masonry */}
        {images && images.length >= 3 && (
          <div className="hidden xl:grid grid-cols-2 gap-4 w-1/2 max-w-[650px]">
            <MotionImage
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              src={images[0].url}
              alt={images[0].alt}
              width={images[0].width || 350}
              height={images[0].height || 350}
              className="rounded-xl row-span-2"
            />

            <MotionImage
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              src={images[1].url}
              alt={images[1].alt}
              width={images[1].width || 350}
              height={images[1].height || 350}
              className="rounded-xl"
            />

            <MotionImage
              variants={scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              src={images[2].url}
              alt={images[2].alt}
              width={images[2].width || 350}
              height={images[2].height || 350}
              className="rounded-xl transition-all"
            />
          </div>
        )}        
      </div>
    </div>
  );
}
