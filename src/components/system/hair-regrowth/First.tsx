"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

export default function First() {
  return (
    
       <motion.div
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

 className="w-full mt-10 mb-20">

      {/* ========================= MOBILE ========================= */}
      <div className="flex flex-col md:hidden w-full px-4 bg-[#F6F6F6] py-4 rounded-2xl">
           <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-3xl font-semibold leading-tight">
          Revive Your Hair Naturally –Effective Hair Regrowth Solutions
        </motion.h2>
        
           <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="font-bold mt-5 text-sm mb-3">
            Clinically Proven Ingredients to Stop Hair Loss & Stimulate Growth
        </motion.p>

   <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}>
          <div className="mt-5 mb-3 w-full">
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="w-auto text-sm font-bold bg-[#3B1D14] text-white px-4 py-3 rounded-full"
            >
              Start Hair Loss Assessment
            </Link>
          </div>
        </motion.div>        

        {/* Masonry grid */}
    <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
         src="/hairgrowthadesktop.svg"
         alt="hairgrowthadesktop"
         width={550}
         height={550}
         className="
           w-[550px]            /* default */
           max-w-[80%]
           h-auto
           mx-auto
           xl:w-[480px]         /* screens < 1280px */
           lg:w-[420px]         /* screens < 1024px */
           md:w-[360px]         /* screens < 768px */
           sm:w-[300px]         /* screens < 640px */
           "
       />   
      </div>

      {/* ========================= DESKTOP ========================= */}
      <div className="hidden md:flex gap-25 bg-[#F6F6F6] p-8 rounded-2xl">
        {/* Right content 50% */}
        <div className="flex-1 max-w-[70%] xl:max-w-[50%]">

                <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-6xl font-extrabold leading-tight mt-4">
            Revive Your Hair
            Naturally –Effective  
            Hair Regrowth 
            Solutions
          </motion.h2>

                <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="font-medium mt-5 opacity-90 w-[85%]">
            Clinically Proven Ingredients to Stop Hair Loss <br />& Stimulate Growth
          </motion.p>


   <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
>
            <div className="mt-6 flex gap-4">
              <Link
                href="https://intake.heroshealth.com/start-online-visit/ed"
                target="_blank"
                className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-sm rounded-full font-bold"
              >Start Hair Loss Assessment</Link>
            </div>
          </motion.div>
        </div>
       
       <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
         src="/hairgrowthadesktop.svg"
         alt="hairgrowthdesktop"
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
    </motion.div>
  );
}
