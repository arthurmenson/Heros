"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { ConfidenceProps } from "@/types";

const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "easeOut"   }
};

const MotionImage = motion(Image);

const defaultProps: ConfidenceProps = {
  title: "Reclaim Your Confidence with Discreet ED Treatment.",
  description: "FDA-approved ED medication prescribed online. Delivered discreetly to your door.",
  badge: {
    icon: "/confidenceguard.svg",
    text: "Trusted by 500K+ men"
  },
  images: [
    { url: "/confidence1.svg", alt: "c1", width: 300, height: 300, label: "Mens ED" },
    { url: "/confidence2.svg", alt: "c2", width: 300, height: 300 },
    { url: "/confidence3.svg", alt: "c3", width: 300, height: 300 }
  ],
  bulletPoints: [
    "Works in as little as 30 minutes",
    "Same active ingredients as Viagra & Cialis",
    "90% cheaper than brand names"
  ],
  primaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Start 3-Minute Assessment",
    target: "_blank"
  },
  secondaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/ed",
    text: "Check Eligibility",
    target: "_blank"
  },
  socialProof: [
    {
      icon: "/star.svg",
      text: "4.8/5 from 12,000+ reviews",
      type: "star"
    },
    {
      text: "247 men started treatment today",
      type: "dot"
    }
  ],
  disclaimer: "*Results may vary. Prescription required. No insurance needed."
};

export default function Confidence({
  title = defaultProps.title,
  description = defaultProps.description,
  badge = defaultProps.badge,
  images = defaultProps.images,
  bulletPoints = defaultProps.bulletPoints,
  primaryButton = defaultProps.primaryButton,
  secondaryButton = defaultProps.secondaryButton,
  socialProof = defaultProps.socialProof,
  disclaimer = defaultProps.disclaimer
}: ConfidenceProps = defaultProps) {
  return (
    <div className="w-full mt-10 mb-20">

      {/* ========================= MOBILE ========================= */}
      <div className="flex flex-col md:hidden w-full px-2">

        {title && (
          <h2 className="text-2xl text-center font-semibold leading-tight">
            {title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < title.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h2>
        )}

        {/* Trusted badge */}
        {badge && (
          <div className="flex items-center gap-2 mt-3 bg-[#1A1A1A0D] w-fit px-3 py-2 rounded-full">
            {badge.icon && <Image src={badge.icon} alt="trusted" width={16} height={16} />}
            <span className="text-sm font-bold opacity-80">{badge.text}</span>
          </div>
        )}

        {/* Masonry grid */}
        {images && images.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-4">
            {images.map((img, index) => (
              index === 0 ? (
                <div key={index} className='rounded-xl w-full h-auto row-span-2'>
                  <MotionImage
                    variants={fadePop}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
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
                  variants={fadePop}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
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

        {/* <p className="text-center font-bold text-sm opacity-80 absolute mt-[115%] ml-11 ">Mens ED</p> */}

        {/* Animated text + actions */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className={'bg-white shadow-md rounded-lg p-3'}
        >
          {/* Bullets */}
          {bulletPoints && bulletPoints.length > 0 && (
            <motion.ul variants={fadePop} className="mt-4 space-y-3">
              {bulletPoints.map((t, i) => (
                <li key={i} className="flex items-center gap-2  opacity-90">
                  <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                  {t}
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
                className="w-full flex justify-center items-center gap-2 bg-[#3B1D14] text-white px-4 py-3 rounded-full"
              >
                {primaryButton.text} <ArrowRight className="size-4" />
              </Link>
            )}

            {/* Gradient-border */}
            {secondaryButton && (
              <Link
                href={secondaryButton.href}
                target={secondaryButton.target || "_blank"}
                className="
                  flex w-full justify-center items-center text-black  px-0.5 py-0.5 rounded-full 
                  bg-linear-to-b from-[#FDD4A3] via-[#FBA69E] via-[#FB6FEC]
                  via-[#84A9FA] via-[#90DCF7] to-[#C7E9AB]
                "
              >
                <span className="bg-white w-full text-center rounded-full py-3 flex items-center justify-center">
                  {secondaryButton.text}
                </span>
              </Link>
            )}
          </motion.div>

          {/* Social proof */}
          {socialProof && socialProof.length > 0 && (
            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              {socialProof.map((proof, index) => (
                <span key={index} className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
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
            <motion.div variants={{  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }}} className="text-sm opacity-70 mt-2">
              {disclaimer}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* ========================= DESKTOP ========================= */}
      <div className="hidden md:flex gap-25 p-10 bg-white rounded-3xl shadow-sm">

{/* XL AND UP — full 3-image masonry */}
{images && images.length >= 3 && (
  <div className="hidden xl:grid grid-cols-2 gap-4 w-1/2 max-w-[650px]">
    <MotionImage
      variants={fadePop}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      src={images[0].url}
      alt={images[0].alt}
      width={images[0].width || 350}
      height={images[0].height || 350}
      className="rounded-xl row-span-2"
    />

    <MotionImage
      variants={fadePop}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      src={images[1].url}
      alt={images[1].alt}
      width={images[1].width || 350}
      height={images[1].height || 350}
      className="rounded-xl"
    />

    <MotionImage
      variants={fadePop}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      src={images[2].url}
      alt={images[2].alt}
      width={images[2].width || 350}
      height={images[2].height || 350}
      className="
        rounded-xl
        -mt-12
        xl:-mt-14
        2xl:-mt-16
        transition-all
      "
    />
  </div>
)}

        {/* Right content 50% */}
        <div className="flex-1 max-w-[70%] xl:max-w-[50%]">
          {badge && (
            <div className="flex items-center gap-2 bg-[#1A1A1A0D] w-fit px-3 py-1.5 rounded-full">
              {badge.icon && <Image src={badge.icon} width={16} height={16} alt="trusted" />}
              <span className="text-xs opacity-80">{badge.text}</span>
            </div>
          )}

          {title && (
            <h2 className="text-5xl font-extrabold leading-tight mt-4">
              {title.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < title.split('\n').length - 1 && <br />}
                </span>
              ))}
            </h2>
          )}

          {description && (
            <p className="mt-5 opacity-80 w-[85%]">
              {description}
            </p>
          )}

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {bulletPoints && bulletPoints.length > 0 && (
              <motion.ul variants={fadePop} className="mt-6 space-y-3">
                {bulletPoints.map((t, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm opacity-90">
                    <span className="w-4 h-4 rounded-full bg-black tex-t-center text-white flex items-center justify-center text-[10px]">
                      ✓
                    </span>
                    {t}
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Buttons */}
            <motion.div variants={fadePop} className="mt-6 flex gap-4">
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
                    flex items-center gap-2 text-black text-xs md:text-sm px-0.5 py-0.5 rounded-full 
                    transition-transform duration-200 hover:-translate-y-0.5
                    bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]
                  "
                >
                  <span className="bg-white rounded-full px-6 py-2 flex items-center justify-center">
                    {secondaryButton.text}
                  </span>
                </Link>
              )}
            </motion.div>

            {/* Social proof */}
            {socialProof && socialProof.length > 0 && (
              <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-6">
                {socialProof.map((proof, index) => (
                  <span key={index} className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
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
              <motion.div variants={{  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }}} className="text-sm opacity-70 mt-2">
                {disclaimer}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
