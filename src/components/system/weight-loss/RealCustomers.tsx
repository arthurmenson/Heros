
"use client";

import Image from "next/image";
import { MotionImage, scaleIn, slideIn } from "./First";
import { motion } from "framer-motion"

export default function RealCustomers() {
  return (
    <div className="w-full">
      <div className="mt-20 md:mt-30 w-full">
               <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-3xl md:text-5xl font-extrabold text-center leading-tight">
          Real Customer Reviews
        </motion.h2>
        <Image
          src="/wlrealcustomers.svg"
          alt="wlrealcustomers"
          width={550} height={550}
          className='mx-auto w-full h-auto mt-5'
        /> 
      </div>
    </div> 
  ) 
}