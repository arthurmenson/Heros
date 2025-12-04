'use client'

import Container from "@/components/system/Container";
import Header from "@/components/system/Header";
import Footer from "@/components/system/Footer";
import Image from "next/image";
import { motion } from "framer-motion"
import First from "@/components/system/skin-care/First";
import Skin from "@/components/system/skin-care/Skin";
import CustomerAndHowitWorks from "@/components/system/skin-care/CustomerAndHowitWorks";
import { scaleIn, slideIn } from "@/components/system/weight-loss/First";
import { CmsMainProps } from "@/var/cms";

export default function Sc({ data, global }: CmsMainProps) {
  return (
    <div>
      <Header header={global?.data?.Header} />
      <Container>
         <First />
         
         <div className="w-full mt-25 mb-20">
               <motion.h2
             variants={slideIn}
             initial="hidden"
             whileInView="show"
             viewport={{ once: true, amount: 0.25 }}
           
             className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight">
             Transform your skin with <br /> personalized dermatology
           </motion.h2>
                  
<div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">

  {/* ====================== COLUMN 1 — BIG OVERLAY CARD ====================== */}
  <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="relative w-full rounded-3xl overflow-hidden bg-gray-100 max-h-[560px]">
    {/* Base image */}
    <Image
      src="/skincare1.jpg"
      alt="skincare"
      width={500}
      height={700}
      className="w-full h-full object-cover"
    />

    {/* OVERLAY TEXT CONTENT - NEW LAYOUT */}
    <div className="absolute inset-0 flex flex-col justify-start px-6 pt-8 pb-4 bg-linear-to-b from-black/10 to-black/5">

      {/* TITLE */}
      <h2 className="text-xl md:text-2xl font-bold text-black leading-tight mt-10 text-center">
        Custom Skincare <br /> Formula
      </h2>

      {/* PRICE — BIG + OUTLINED */}
      <div className="mt-3 flex justify-center gap-3 text-sm items-center">
         Starting at
        <div  className="border border-red-600 text-red-600 font-extrabold text-lg md:text-xl px-3 py-1 rounded-lg">
          $159
        </div>
      </div>

      {/* BUTTON */}
      <button className="mt-4 bg-black mx-auto text-white text-xs md:text-sm font-semibold py-2.5 px-4 rounded-full w-fit shadow cursor-pointer hover:bg-[rgba(10,10,10,0.6)] transition-all">
        Start Comprehensive Assessment
      </button>
    </div>

    {/* Bottom floating label */}
    <div className="absolute bottom-4 w-full mx-auto bg-white rounded-xl py-2 px-4 shadow-md text-sm md:text-base font-medium max-w-[90%]" style={{ left: '50%', transform: 'translateX(-50%)'}}>
      Achieve healthy, radiant skin with <br /> professional guidance.
    </div>
  </motion.div>

  {/* ====================== COLUMN 2 — TALL PORTRAIT ====================== */}
  <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="w-full rounded-3xl overflow-hidden max-h-[560px]">
    <Image
      src="/skincare2.jpg"
      alt="skincare portrait"
      width={500}
      height={700}
      className="w-full h-full object-cover rounded-3xl"
    />
  </motion.div>

  {/* ====================== COLUMN 3 — 2 STACKED IMAGES ====================== */}
  <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="flex  md:flex-col gap-5">

    <div className="w-full rounded-3xl overflow-hidden max-h-[270px]">
      <Image
        src="/skincare3.jpg"
        alt="skincare drop"
        width={500}
        height={400}
        className="w-full h-full object-cover rounded-3xl"
      />
    </div>

    <div className="w-full rounded-3xl overflow-hidden max-h-[270px]">
      <Image
        src="/skincare4.jpg"
        alt="skincare bottle"
        width={500}
        height={400}
        className="w-full h-full object-cover rounded-3xl"
      />
    </div>

  </motion.div>
</div>

         </div> 
         
         <Skin />
         <CustomerAndHowitWorks />
         {/* =======================
            MILLIONS OF GUYS LOVE HEROS
             ======================= 
          */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="w-full mt-28 mb-30"
          >
           <motion.h2
             variants={{
             hidden: { opacity: 0, y: 20 },
             show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight"
          >See why millions of guys love heros</motion.h2>

          <motion.div
            variants={{
            show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } }
            }}
           className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4"
          >
         {[
            {
              name: "Mayank Patel",
              desc: "32, Client",
              text: "I've struggled with flaky skin for years, but Hero's Hydra-Fix Cream saved me! After just 3 days, my face felt plump and smooth. No more tightness—just dewy, happy skin. Obsessed!"
            },
            {
              name: "George Brown",
              desc: "29, Client",
              text: "Hero's Brightening Serum faded my sunspots better than my $100 luxury cream. In 4 weeks, my skin tone looked even, and coworkers asked if I got a facial. Chef’s kiss."
            },
            {
              name: "Yassin Abdallah",
              desc: "35, Client",
              text: "Most products make me red, but Hero's Calming Gel soothed my rosacea instantly. Not a miracle cure, but my cheeks finally aren’t angry 24/7. Will repurchase forever."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.96 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.55, ease: "easeOut" }
                 }
              }}
              className="bg-[#FAFAFA] rounded-3xl border border-gray-200 p-7 text-center">
                <Image 
                  src={i === 1 ? "skinshowoff2.svg" : "skinshowoff1.svg"} 
                  alt={"skinshowoff" + String(i)} 
                  width={100} 
                  height={100}
                  className='mx-auto mb-5'
                />
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                <div className="mt-4 mb-4 flex justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#A9C8C1] flex items-center justify-center">
                    <span className="text-2xl text-black">“</span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed font-medium">{item.text}</p>
              </motion.div>
              ))}
           </motion.div>
        </motion.div>  
        <Footer 
                  footer={global?.data?.Footer}     
                  faq={global?.data?.Faqs}           
          showForm={true} 
          data={{ title: 'Get your free Skincare Routine Guide', 
          desc: 'Written by board-certified dermatologists to support your skincare journey.' }} 
        />
      </Container>
    </div>
  );
}
