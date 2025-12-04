"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { HowItWorksText } from "../men-ed/EDWorks";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

const fade:Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
}  

export default function CustomerAndHowitWorks() {
  return (
    <div className="w-full">

      {/* ============================================
          SECTION 1 — BEFORE & AFTER RESULT CARDS
      ============================================= */}
      <div className="mt-20 w-full">

              <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-3xl md:text-5xl font-extrabold text-center leading-tight">
          Real Customer Reviews
        </motion.h2>

        {/* RESULTS GRID */}
        <div className="mt-15 grid grid-cols-1 md:grid-cols-3 gap-8 px-4">

          {/* ============ CARD 1 ============ */}
          <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="bg-[#F7F7F7] border border-gray-100 rounded-2xl p-4 md:p-8 shadow-sm flex flex-col gap-4">
            <div className='text-sm font-semibold text-center'>Eric Hall, 42</div>
            <div className='mx-auto bg-[#F1EDE7] rounded-full px-5 py-2 font-medium text-xs'>
               Clearer skin in 6 weeks
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Image
                src="/skincustomer1before.avif"
                alt="before"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
              />
              <Image
                src="/skincustomer1after.avif"
                alt="after"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
            <div className='mt-2'>
               {'"'}My skin has never looked better - the dark spots are fading!
            </div>   
            <div className='text-xs md:text-sm text-gray-400 italic'>
               Images are illustrative only and not of actual patients. Results vary by individual.
            </div>
          </motion.div>

          {/* ============ CARD 2 ============ */}
          <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="bg-[#F7F7F7] border border-gray-100 rounded-2xl p-4 md:p-8 shadow-sm flex flex-col gap-4">
            <div className='text-sm font-semibold text-center'>Eric Hall, 42</div>
            <div className='mx-auto bg-[#F1EDE7] rounded-full px-5 py-2 font-medium text-xs'>
               Acne cleared in 3 months
            </div>            
            <div className="grid grid-cols-2 gap-3">
              <Image
                src="/skincustomer2before.avif"
                alt="before"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
              />
              <Image
                src="/skincustomer2after.avif"
                alt="after"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
            <div className='mt-2'>
               {'"'}Hero{"'"}s retinol serum transformed my skin texture completely!
            </div>   
            <div className='text-xs md:text-sm text-gray-400 italic'>
               Images are illustrative only and not of actual patients. Results vary by individual.
            </div>
          </motion.div>

          {/* ============ CARD 3 ============ */}
          <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="bg-[#F7F7F7] border border-gray-100 rounded-2xl p-4 md:p-8 shadow-sm flex flex-col gap-4">
            <div className='text-sm font-semibold text-center'>Eric Hall, 42</div>
            <div className='mx-auto bg-[#F1EDE7] rounded-full px-5 py-2 font-medium text-xs'>
               Dark spots gone in 2 months
            </div>                 
            <div className="grid grid-cols-2 gap-3">
              <Image
                src="/skincustomer3before.avif"
                alt="before"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
              />
              <Image
                src="/skincustomer3after.avif"
                alt="after"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
            <div className='mt-2'>
               {'"'}The vitamin C serum gave me the glow I{"'"}ve always wanted!
            </div>   
            <div className='text-xs md:text-sm text-gray-400 italic'>
               Images are illustrative only and not of actual patients. Results vary by individual.
            </div>
          </motion.div>

        </div>
      </div>

{/* ============================================
    SECTION 2 — How it works
============================================= */}
<div className="mt-20 md:mt-35">

  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    variants={fade}
    className="
      bg-[#F6EFE7] rounded-3xl 
      px-5 md:px-10 py-7 md:py-10 
      flex flex-col md:flex-row 
      items-center gap-10 md:gap-20
    "
  >

    {/* MOBILE: TEXT FIRST */}
    <div className="md:hidden w-full">
      <HowItWorksText />
    </div>

    {/* IMAGE (show only once on mobile + desktop) */}
    <div className="relative w-full md:w-[48%]">
      <Image
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
        src="/longhands.svg"
        alt="longhands"
        width={700}
        height={700}
        className="w-full h-auto rounded-2xl"
      />
    </div>

    {/* DESKTOP: TEXT RIGHT */}
    <div className="hidden md:block w-[45%]">
      <HowItWorksText />
    </div>

    {/* REMOVED DUPLICATE MOBILE IMAGE */}
  </motion.div>

</div>


    </div>
  );
}