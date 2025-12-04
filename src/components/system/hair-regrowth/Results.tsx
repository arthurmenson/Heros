"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

const fade: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};


export default function Results() {
  return (
    <div
      className="
        w-full 
        mt-10 md:mt-32 
        mb-10 md:mb-28 
        space-y-16 md:space-y-28   /* reduce spacing on mobile */
      "
    >

      {/* =======================================================
          RESULTS SECTION
      ======================================================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fade}
        className="w-full px-4 md:px-0 mt-10 md:mt-20"
      >
        <div className="flex flex-col items-start md:flex-row gap-10 md:gap-24">

          {/* TEXT */}
          <div className="flex-1 max-w-full md:max-w-[55%]">
            
       <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

 className="text-3xl md:text-5xl font-extrabold leading-tight">
              Results
            </motion.h2>

            
       <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

 className="font-base text-sm md:text-base md:font-bold mt-4 md:mt-5 opacity-90">
              Don’t just take our word for it—see the
              transformation for yourself! Our hair regrowth
              solutions have helped thousands of men and
              women regain thicker, healthier hair.
            </motion.p>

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
  className="mt-6 flex gap-4">
                <Link
                  href="https://intake.heroshealth.com/start-online-visit/ed"
                  target="_blank"
                  className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-xs md:text-sm rounded-full font-bold"
                >
                  Start Hair Loss Assessment
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* IMAGE */}
          <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/hairregrowthimgasian.svg"
            alt="hairregrowthimgasian"
            width={550}
            height={550}
            className="
              w-[90%] mx-auto md:mx-0
              max-w-full h-auto
              mt-0 md:mt-10
              md:w-[460px]
              lg:w-[520px]
              xl:w-[580px]
            "
          />
        </div>
      </motion.div>
    </div>
  );
}
