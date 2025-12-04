"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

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

const MotionImage = motion(Image);

export default function Pt141() {
  return (
    <div className="mt-20 mb-10">

      {/* ====================== MOBILE ====================== */}
      <div className="flex flex-col md:hidden w-full px-2">

        {/* Heading + desc */}
       <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="text-2xl font-semibold leading-tight text-center"
>
          Ignite Your Desire <br />
          With Clinically Proven PT-141
        </motion.h2>

        <p className="text-sm opacity-80 mt-3 text-center">
          Boost natural desire and intimacy. Feel confident, connected, and in control again.
        </p>

        {/* IMAGE */}
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
          src="/hugginggirl.svg"
          alt="hugginggirl"
          width={500}
          height={500}
          className="w-full h-auto mt-5"
        />

        {/* Animated container */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="w-full shadow-md pb-5 px-3 rounded-2xl"
        >
          {/* Bullets */}
          <motion.ul variants={fadePop} className="mt-6 space-y-3">
            {[
              "No need for Viagra or Cialis",
              "Onset as fast as 30–60 minutes",
              "Works for both men & women"
            ].map((text, index) => (
              <li key={index} className="flex items-center gap-2 text-sm opacity-90">
                <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                  ✓
                </span>
                {text}
              </li>
            ))}
          </motion.ul>

          {/* Buttons */}
          <motion.div variants={fadePop} className="mt-5 flex flex-col gap-3 w-full">
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="w-full flex justify-center items-center gap-2 bg-black text-white text-sm px-4 py-3 rounded-full"
            >
              Start PT-141 Assessment <ArrowRight className="size-4" />
            </Link>

            {/* Gradient border */}
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="
                flex w-full justify-center items-center text-black text-sm px-0.5 py-0.5 rounded-full
                bg-linear-to-b from-[#FDD4A3] via-[#FBA69E] via-[#FB6FEC] via-[#84A9FA] via-[#90DCF7] to-[#C7E9AB]
              "
            >
              <span className="bg-white w-full text-center rounded-full py-3 flex items-center justify-center">
                Check Eligibility
              </span>
            </Link>
          </motion.div>

          {/* Social Proof */}
          <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
            <span className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
              <Image src="/star.svg" alt="star" width={70} height={70} />
              <span className="opacity-80">4.8/5 from 11,000+ reviews</span>
            </span>

            <span className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
              <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
              <span className="opacity-80">228 men started treatment today</span>
            </span>
          </motion.div>

          <motion.div variants={fadePop} className="text-xs opacity-60 mt-2">
            *Results may vary. Prescription required. No insurance needed.
          </motion.div>
        </motion.div>
      </div>

      {/* ====================== DESKTOP ====================== */}
      <div className="hidden md:flex items-start justify-between gap-20 shadow-md p-10 rounded-3xl border-t">

        {/* IMAGE NOW ON LEFT */}
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
          src="/hugginggirl.svg"
          alt="hugginggirl"
          width={550}
          height={550}
          className="
              shrink-0
              w-[550px]            /* default */
    max-w-full
    h-auto

    xl:w-[480px]         /* screens < 1280px */
    lg:w-[420px]         /* screens < 1024px */
    md:w-[360px]         /* screens < 768px */
    sm:w-[300px]         /* screens < 640px */
         "
        />

        {/* TEXT ON RIGHT */}
        <div className="flex-1 max-w-[550px]">

          <span className="inline-flex justify-center items-center gap-2 text-[#70978F] bg-[#70978F1A] text-sm p-3 rounded-md">
            <span className="inline-block bg-[#70978F] w-2 h-2 rounded-full"></span>
            Trusted longevity science
          </span>

       <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="mt-5 leading-[1.2] text-5xl font-semibold"
>
            Ignite Your Desire With <br /> Clinically Proven PT-141
          </motion.h2>

          <p className="text-normal mt-5 opacity-80">
            Boost natural desire and intimacy. Feel confident, connected, and in control again.
          </p>

          {/* Animated rows */}
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.ul variants={fadePop} className="mt-5 space-y-3">
              {[
                "No need for Viagra or Cialis",
                "Onset as fast as 30–60 minutes",
                "Works for both men & women"
              ].map((text, index) => (
                <li key={index} className="flex items-center gap-2 opacity-90 font-semibold">
                  <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                  <span className="opacity-80">{text}</span>
                </li>
              ))}
            </motion.ul>

            {/* Buttons */}
            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              <Link
                href="https://intake.heroshealth.com/start-online-visit/ed"
                target="_blank"
                className="flex items-center gap-2 bg-black text-white px-5 py-3 text-sm rounded-full"
              >
                Start PT-141 Assessment <ArrowRight className="size-4" />
              </Link>

              <Link
                href="https://intake.heroshealth.com/start-online-visit/ed"
                target="_blank"
                className="
                  flex items-center gap-2 text-black text-sm px-0.5 py-0.5 rounded-full
                  bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]
                "
              >
                <span className="bg-white rounded-full px-6 py-2 flex items-center justify-center">
                  Learn About PT-141
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
