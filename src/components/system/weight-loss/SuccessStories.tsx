

"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { fadePop, scaleIn, slideIn } from "./First";
import { useState } from "react";

const fade:Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
}  


export default function SuccessStories() {
   return (
      <div className='py-10 md:py-20 px-0 md:px-10'>
            <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-3xl md:text-4xl font-semibold leading-tight text-center w-full md:w-[40%] mx-auto">
            Join 25,000+ Success Stories                  
         </motion.h2>
         <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-sm md:text-base opacity-80 mt-4 mb-5 text-center w-full md:w-[40%] mx-auto">
            Real people, real results. See what our patients are saying about their transformation.
         </motion.p>   
         <div className='grid grid-cols-1 md:grid-cols-3 gap-3 mt-8 border-b border-gray-200 pb-10'>
           {[
              {
                src: 'ssforwlrv1.svg',
                title: 'Jennifer K.',
                loss: 'Lost 31 lbs in 12 weeks',
                desc: `"I've tried everything - this is the only program that actually worked. The medication made all the difference in controlling my appetite. Down 31 lbs and feeling amazing!"`
              },
              {
                src: 'ssforwlrv2.svg',
                title: 'Michael R.',
                loss: 'Lost 42 lbs in 16 weeks',
                desc: `"The coaching calls kept me motivated and the medication made it so much easier to stick to my plan. 42 lbs down and my energy is through the roof!"`
              },
              {
                src: 'ssforwlrv3.svg',
                title: 'Lisa P.',
                loss: 'Lost 28 lbs in 10 weeks',
                desc: `"Finally a program that understands the science behind weight loss. The medical approach made all the difference. Highly recommend!"`
              }                            
           ].map((k, i)=> (
                          <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}  className='bg-white shadow-lg rounded-2xl p-7 outline outline-gray-200' key={i}>
                 <div className='flex items-start gap-3'>
                   <Image 
                     src={"/" + k.src} 
                     alt={k.src.split(".")[0]} 
                     width={50} 
                     height={50}
                   />  
                   <div>
                     <div className='text-sm md:text-base font-bold'>{k.title}</div>
                     <div className='text-xs md:text-sm text-[#4CAF50]'>{k.loss}</div>
                   </div>  
                 </div> 
                 <div className="text-sm mt-5">⭐⭐⭐⭐⭐</div>
                 <p className='mt-5 text-sm md:text-base'>{k.desc}</p>
              </motion.div>
           ))}
         </div>
         <div className='mt-10 gap-8 md:gap-14 flex items-center flex-wrap justify-center'> 
            {[
              {
               title: '25,000+',
               value: 'Happy Patients'
              },
              {
               title: '4.9/5',
               value: 'Average Rating'
              },
              {
               title: '94%',
               value: 'Success Rate'
              },
              {
               title: '30-Day',
               value: 'Money Back'
              }                                          
            ].map((k, i)=> (
               <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 key={i}> 
                 <div className='text-center text-lg md:text-2xl font-semibold text-transparent bg-clip-text bg-[linear-gradient(101.03deg,#2E7D32_0%,#1B5E20_100%)]'>{k.title}</div>
                 <div className='text-center text-sm'>{k.value}</div>
               </motion.div>   
            ))} 
         </div>
      </div>
   )
}