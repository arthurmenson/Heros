"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

export default function First() {
  return (
    <div className="w-full mt-10 mb-20">

      {/* ========================= MOBILE ========================= */}
      <div className="flex flex-col md:hidden w-full px-2">
        <motion.h2  
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

 className="text-3xl font-semibold leading-tight">
          Skin Care
        </motion.h2>
        
       <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="font-bold mt-5 text-sm mb-3">
            Personalized treatments for wrinkles, acne, dark
            spots, and more—provided in partnership with the
            clinical expertise of Apostrophe.
        </motion.p>


            <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className=" mt-5 opacity-60  text-sm mb-3">
            Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. Compounded drugs are not FDA-approved, and the FDA does not verify their safety, effectiveness, or quality.
        </motion.p>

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
           className="mt-5 mb-3 w-full">
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="w-auto text-sm font-bold bg-[#3B1D14] text-white px-4 py-3 rounded-full"
            >
              Start Comprehensive Assessment
            </Link>
          </motion.div>
        </motion.div>        

        {/* Masonry grid */}
        <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
         src="/skincare.svg"
         alt="skincare"
         width={550}
         height={550}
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
      </div>

      {/* ========================= DESKTOP ========================= */}
      <div className="hidden md:flex gap-25">
        {/* Right content 50% */}
        <div className="flex-1 max-w-[70%] xl:max-w-[50%]">

                 <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-7xl font-extrabold leading-tight mt-4">Skin Care</motion.h2>

                 <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="font-bold text-lg mt-5 opacity-90 w-[85%]">
            Personalized treatments for wrinkles, acne, dark
            spots, and more—provided in partnership with the
            clinical expertise of Apostrophe.
          </motion.p>

                 <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="font-medium mt-5 opacity-60 w-[85%]">
            Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. Compounded drugs are not FDA-approved, and the FDA does not verify their safety, effectiveness, or quality.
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
                className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-sm rounded-full font-bold"
              >Start Comprehensive Assessment</Link>
            </motion.div>
          </motion.div>
        </div>
       
    <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
         src="/skincare.svg"
         alt="skincare"
         width={550}
         height={550}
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
      </div>
    </div>
  );
}
