"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

export default function Confidence() {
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
          Reclaim Your Confidence <br />
          with Discreet ED Treatment.
        </motion.h2>
        
        <motion.p    variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="font-bold mt-5 text-sm md:rte mb-3">
          Clinically proven ED treatment prescribed online. Discreet delivery to your door.
        </motion.p>

< motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
>
          <div className="mt-5 mb-3 w-full">
            <Link
              href="https://intake.heroshealth.com/start-online-visit/ed"
              target="_blank"
              className="w-auto text-sm font-bold bg-[#3B1D14] text-white px-4 py-3 rounded-full"
            >
              Start Comprehensive Assessment
            </Link>
          </div>
        </motion.div>        

        {/* Masonry grid */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className='rounded-xl w-full h-auto row-span-2'>
       <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/confidence1.svg"
            alt="c1"
            width={300}
            height={300}
            className="rounded-xl w-full h-auto row-span-2"
          />
          <p className="text-center font-bold text-sm opacity-80 mt-4 ">Mens ED</p>
          </div>

       <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/confidence2.svg"
            alt="c2"
            width={300}
            height={300}
            className="rounded-xl w-full h-auto"
          />

        <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/confidence3.svg"
            alt="c3"
            width={300}
            height={300}
            className="rounded-xl w-full h-auto"
          />
        </div>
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
 className="text-6xl font-extrabold leading-tight mt-4">
            Reclaim Your <br />
            Confidence. <br />
            Discreet ED <br />
            Treatment.
          </motion.h2>

           <motion.p
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="font-bold mt-5 opacity-90 w-[85%]">
            Clinically proven ED treatment prescribed online. Discreet delivery to your door.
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
              >Start Comprehensive Assessment</Link>
            </div>
          </motion.div>
        </div>

{/* XL AND UP — full 3-image masonry */}
<div className="hidden xl:grid grid-cols-2 gap-4 w-1/2 max-w-[650px]">
  
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
    src="/confidence1.svg"
    alt="c1"
    width={350}
    height={350}
    className="rounded-xl row-span-2"
  />

<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

    src="/confidence2.svg"
    alt="c2"
    width={350}
    height={350}
    className="rounded-xl"
  />

<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

    src="/confidence3.svg"
    alt="c3"
    width={350}
    height={350}
    className="
      rounded-xl
      transition-all
    "
  />
</div>        
      </div>
    </div>
  );
}
