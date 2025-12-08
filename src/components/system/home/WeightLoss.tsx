"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { WeightLossProps } from "@/types";

const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};

const MotionImage = motion(Image);

const defaultProps: WeightLossProps = {
  badge: {
    text: "Medical-Grade Weight Loss solutions",
    color: "#E6B591",
    bgColor: "#E6B5911A"
  },
  title: "Clinically Proven GLP-1 Weight Loss",
  description: "Personalized prescription treatments for weight loss—delivered by board-certified physicians.",
  bulletPoints: [
    "Visible results in 2-4 weeks",
    "Lose up to 15% body weight with physician-guided GLP-1 therapy",
    "90-day money-back guarantee"
  ],
  primaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/sematirzintake",
    text: "Start your GLP-1 Assessment",
    target: "_blank"
  },
  secondaryButton: {
    href: "https://intake.heroshealth.com/start-online-visit/sematirzintake",
    text: "Check Eligibility",
    target: "_blank"
  },
  socialProof: [
    {
      icon: "/star.svg",
      text: "4.8/5 from 512,000+ users",
      type: "star"
    },
    {
      text: "289 people started treatment today",
      type: "dot"
    }
  ],
  disclaimer: "*Individual results may vary. Consult healthcare provider.",
  insuranceCheck: {
    icon: "/guardcheck.svg",
    title: "Check your insurance - free",
    description: "See if GLP-1 medication may be covered"
  },
  mobileImage: {
    url: "/girlmobile.avif",
    alt: "girlmobile",
    width: 500,
    height: 500
  },
  desktopImage: {
    url: "/girldesktop.avif",
    alt: "girldesktop",
    width: 550,
    height: 550
  }
};

export default function WeightLoss({
  badge = defaultProps.badge,
  title = defaultProps.title,
  description = defaultProps.description,
  bulletPoints = defaultProps.bulletPoints,
  primaryButton = defaultProps.primaryButton,
  secondaryButton = defaultProps.secondaryButton,
  socialProof = defaultProps.socialProof,
  disclaimer = defaultProps.disclaimer,
  insuranceCheck = defaultProps.insuranceCheck,
  mobileImage = defaultProps.mobileImage,
  desktopImage = defaultProps.desktopImage
}: WeightLossProps = defaultProps) {
  return (
    <div className="mt-10 mb-10">

      {/* MOBILE */}
      <div className="flex flex-col md:hidden w-full">

       {mobileImage && (
          <MotionImage
            variants={fadePop}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            src={mobileImage.url}
            alt={mobileImage.alt}
            width={mobileImage.width || 500}
            height={mobileImage.height || 500}
            className="w-full h-auto"
          />
        )}

        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full"
        >
          {/* Extra Section */}
          {insuranceCheck && (
            <motion.div
              variants={fadePop}
              className="flex gap-4 items-center w-full mt-3 bg-[#F9F9F9] p-3 rounded-lg"
            >
              {insuranceCheck.icon && <Image src={insuranceCheck.icon} alt="guardcheck" width={25} height={25} />}
              <div>
                <div className="font-bold">{insuranceCheck.title}</div>
                <div className="text-xs">{insuranceCheck.description}</div>
              </div>
            </motion.div>
          )}

          {/* Buttons block */}
          <motion.div variants={fadePop} className="mt-5 flex flex-col gap-3 w-full">
            {primaryButton && (
              <Link
                className="flex w-full justify-center items-center gap-2 bg-black text-white text-sm px-4 py-3 rounded-full outline hover:bg-[#e6b591] transition duration-200"
                target={primaryButton.target || "_blank"}
                href={primaryButton.href}
              >
                {primaryButton.text}
                <ArrowRight className="size-4" />
              </Link>
            )}

            {secondaryButton && (
              <Link
                className="
                  flex w-full justify-center items-center text-black text-sm px-0.5 py-0.5 rounded-full 
                  transition duration-200
                  bg-linear-to-b from-[#FDD4A3] via-[#FBA69E] via-[#FB6FEC] via-[#84A9FA] via-[#90DCF7] to-[#C7E9AB]
                "
                target={secondaryButton.target || "_blank"}
                href={secondaryButton.href}
              >
                <span className="bg-white w-full text-center rounded-full py-3 flex items-center justify-center gap-2">
                  {secondaryButton.text}
                </span>
              </Link>
            )}
          </motion.div>

          {/* Social Proof */}
          {socialProof && socialProof.length > 0 && (
            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-3">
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
            <motion.div variants={{
              hidden: { opacity: 0, y: 20, scale: 0.97 },
              show: { opacity: 0.5, y: 0, scale: 1 }
            }} className="text-sm opacity-40 mt-2">
              {disclaimer}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:flex items-start justify-between">
        <div>
          {badge && (
            <span 
              className="inline-flex justify-center items-center gap-2 text-sm font-medium p-3 rounded-md"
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
            <h2 className="mt-5 leading-[1.2] text-6xl font-semibold">
              {title}
            </h2>
          )}

          {description && (
            <p className="text-normal font-medium mt-5">
              {description}
            </p>
          )}

          {/* Stagger Content Below */}
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {bulletPoints && bulletPoints.length > 0 && (
              <motion.ul variants={fadePop} className="mt-5">
                {bulletPoints.map((text, index) => (
                  <li
                    className="mb-2 opacity-90 flex items-center font-medium gap-2"
                    key={index}
                  >
                    <span 
                      className="text-white w-4 h-4 text-xs inline-flex item-center justify-center rounded-full"
                      style={{ backgroundColor: badge?.color || "#E6B591" }}
                    >
                      ✓
                    </span>
                    {text}
                  </li>
                ))}
              </motion.ul>
            )}

            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              {primaryButton && (
                <Link
                  className="flex items-center gap-2 bg-black text-white text-xs md:text-sm px-4 py-2 rounded-full outline hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                  target={primaryButton.target || "_blank"}
                  href={primaryButton.href}
                >
                  {primaryButton.text}
                  <ArrowRight className="size-3" />
                </Link>
              )}

              {secondaryButton && (
                <Link
                  className="
                    flex items-center gap-2 text-black text-xs md:text-sm px-0.5 py-0.5 rounded-full 
                    transition-transform duration-200 hover:-translate-y-0.5
                    bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]
                  "
                  target={secondaryButton.target || "_blank"}
                  href={secondaryButton.href}
                >
                  <span className="bg-white rounded-full px-4 py-2 flex items-center gap-2">
                    {secondaryButton.text}
                  </span>
                </Link>
              )}
            </motion.div>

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
              <motion.div variants={{
                hidden: { opacity: 0, y: 20, scale: 0.97 },
                show: { opacity: 0.5, y: 0, scale: 1 }
              }} className="text-sm opacity-60 mt-2">
                {disclaimer}
              </motion.div>
            )}
          </motion.div>
        </div>
{desktopImage && (
          <MotionImage
            variants={fadePop}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            src={desktopImage.url}
            alt={desktopImage.alt}
            width={desktopImage.width || 550}
            height={desktopImage.height || 550}
            className="w-full max-w-[550px] h-auto md:w-[450px] lg:w-[550px]"
            sizes="(max-width: 768px) 90vw,
                   (max-width: 1024px) 50vw,
                   550px"
          />
        )}

      </div>
    </div>
  );
}
