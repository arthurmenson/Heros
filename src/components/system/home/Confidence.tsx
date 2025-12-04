"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, Variants } from "framer-motion";

const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "easeOut"   }
};

const MotionImage = motion(Image);

export default function Confidence() {
  return (
    <div className="w-full mt-10 mb-20">

      {/* ========================= MOBILE ========================= */}
      <div className="flex flex-col md:hidden w-full px-2">

        <h2 className="text-2xl text-center font-semibold leading-tight">
          Reclaim Your Confidence <br />
          with Discreet ED Treatment.
        </h2>

        {/* Trusted badge */}
        <div className="flex items-center gap-2 mt-3 bg-[#1A1A1A0D] w-fit px-3 py-2 rounded-full">
          <Image src="/confidenceguard.svg" alt="trusted" width={16} height={16} />
          <span className="text-sm font-bold opacity-80">Trusted by 500K+ men</span>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className='rounded-xl w-full h-auto row-span-2'>
          <MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
            src="/confidence1.svg"
            alt="c1"
            width={300}
            height={300}
            className="rounded-xl w-full h-auto row-span-2"
          />
          <p className="text-center font-bold text-sm opacity-80 mt-4 ">Mens ED</p>
          </div>

          <MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
            src="/confidence2.svg"
            alt="c2"
            width={300}
            height={300}
            className="rounded-xl w-full h-auto"
          />

         <MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
            src="/confidence3.svg"
            alt="c3"
            width={300}
            height={300}
            className="rounded-xl w-full h-auto"
          />
        </div>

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
          <motion.ul variants={fadePop} className="mt-4 space-y-3">
            {[
              "Works in as little as 30 minutes",
              "Same active ingredients as Viagra & Cialis",
              "90% cheaper than brand names"
            ].map((t, i) => (
              <li key={i} className="flex items-center gap-2  opacity-90">
                <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </motion.ul>

          {/* Buttons */}
          <motion.div variants={fadePop} className="mt-5 flex flex-col gap-3 w-full">
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="w-full flex justify-center items-center gap-2 bg-[#3B1D14] text-white px-4 py-3 rounded-full"
            >
              Start 3-Minute Assessment <ArrowRight className="size-4" />
            </Link>

            {/* Gradient-border */}
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="
                flex w-full justify-center items-center text-black  px-0.5 py-0.5 rounded-full 
                bg-linear-to-b from-[#FDD4A3] via-[#FBA69E] via-[#FB6FEC]
                via-[#84A9FA] via-[#90DCF7] to-[#C7E9AB]
              "
            >
              <span className="bg-white w-full text-center rounded-full py-3 flex items-center justify-center">
                Check Eligibility
              </span>
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
            <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
              <Image src="/star.svg" alt="star" width={70} height={70} />
              <span className="opacity-80">4.8/5 from 12,000+ reviews</span>
            </span>

            <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
              <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
              <span className="opacity-80">247 men started treatment today</span>
            </span>
          </motion.div>

          <motion.div variants={{  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }}} className="text-sm opacity-70 mt-2">
            *Results may vary. Prescription required. No insurance needed.
          </motion.div>
        </motion.div>
      </div>

      {/* ========================= DESKTOP ========================= */}
      <div className="hidden md:flex gap-25 p-10 bg-white rounded-3xl shadow-sm">

{/* XL AND UP — full 3-image masonry */}
<div className="hidden xl:grid grid-cols-2 gap-4 w-1/2 max-w-[650px]">
  
  <MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
    src="/confidence1.svg"
    alt="c1"
    width={350}
    height={350}
    className="rounded-xl row-span-2"
  />

<MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
    src="/confidence2.svg"
    alt="c2"
    width={350}
    height={350}
    className="rounded-xl"
  />

<MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
    src="/confidence3.svg"
    alt="c3"
    width={350}
    height={350}
    className="
      rounded-xl
      -mt-12
      xl:-mt-14
      2xl:-mt-16
      transition-all
    "
  />
</div>

        {/* Right content 50% */}
        <div className="flex-1 max-w-[70%] xl:max-w-[50%]">
          <div className="flex items-center gap-2 bg-[#1A1A1A0D] w-fit px-3 py-1.5 rounded-full">
            <Image src="/confidenceguard.svg" width={16} height={16} alt="trusted" />
            <span className="text-xs opacity-80">Trusted by 500K+ men</span>
          </div>

          <h2 className="text-5xl font-extrabold leading-tight mt-4">
            Reclaim Your <br />
            Confidence. <br />
            Discreet ED <br />
            Treatment.
          </h2>

          <p className="mt-5 opacity-80 w-[85%]">
            FDA-approved ED medication prescribed online. Delivered discreetly to your door.
          </p>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.ul variants={fadePop} className="mt-6 space-y-3">
              {[
                "Works in as little as 30 minutes",
                "Same active ingredients as Viagra & Cialis",
                "90% cheaper than brand names"
              ].map((t, i) => (
                <li key={i} className="flex items-center gap-2 text-sm opacity-90">
                  <span className="w-4 h-4 rounded-full bg-black tex-t-center text-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </motion.ul>

            {/* Buttons */}
            <motion.div variants={fadePop} className="mt-6 flex gap-4">
              <Link
                href="https://intake.heroshealth.com/start-online-visit/ed"
                target="_blank"
                className="flex items-center gap-2 bg-black text-white px-5 py-3 text-sm rounded-full"
              >
                Start 3-Minute Assessment <ArrowRight className="size-4" />
              </Link>

              <Link
                href="https://intake.heroshealth.com/start-online-visit/ed"
                target="_blank"
                className="
                  flex items-center gap-2 text-black text-xs md:text-sm px-0.5 py-0.5 rounded-full 
                  transition-transform duration-200 hover:-translate-y-0.5
                  bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]
                "
              >
                <span className="bg-white rounded-full px-6 py-2 flex items-center justify-center">
                  Check Eligibility
                </span>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-6">
              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <Image src="/star.svg" alt="star" width={70} height={70} />
                <span className="opacity-80">4.8/5 from 12,000+ reviews</span>
              </span>

              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
                <span className="opacity-80">247 men started treatment today</span>
              </span>
            </motion.div>

            <motion.div variants={{  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }}} className="text-sm opacity-70 mt-2">
              *Results may vary. Prescription required. No insurance needed.
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
