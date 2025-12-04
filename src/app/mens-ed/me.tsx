'use client'

import Container from "@/components/system/Container";
import Header from "@/components/system/Header";
import Footer from "@/components/system/Footer";
import Confidence from "@/components/system/men-ed/Confidence";
import Image from "next/image";
import { motion } from "framer-motion"
import EDWorks from "@/components/system/men-ed/EDWorks";
import { MotionImage, scaleIn, slideIn } from "@/components/system/weight-loss/First";
import { CmsMainProps } from "@/var/cms";

export default function Me({ data, global }: CmsMainProps) {
  return (
    <div>
      <Header header={global?.data?.Header} />
      <Container>
         <Confidence />
         <motion.p   variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="font-medium text-sm text-gray-500 text-center px-3 md:px-30">
            Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. 
            Compounded drugs are not FDA-approved, and the FDA does not verify their safety,
            effectiveness, or quality.
         </motion.p>
         <div className="w-full mt-20 mb-20"> 
           <motion.h2
             variants={slideIn}
             initial="hidden"
             whileInView="show"
             viewport={{ once: true, amount: 0.25 }}
            className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight">
             Get hard & stay hard<br /> anytime the mood strikes
           </motion.h2>
           <div className='grid grid-cols-1 md:grid-cols-3 gap-3 mt-10'>
             
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 src="/moddstrike1.svg" alt="moddstrike1" width={700} height={700} />
             
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 src="/moddstrike2.svg" alt="moddstrike1" width={700} height={700} />
             
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 src="/moddstrike3.svg" alt="moddstrike1" width={700} height={700} />
           </div>
         </div> 
         <EDWorks />
{/* =======================
    MILLIONS OF GUYS LOVE HEROS
======================= */}
<motion.div
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="w-full mt-28 mb-20"
>
  <motion.h2
    variants={{
      hidden: { opacity: 0, y: 20 },
      show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }}
    className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight"
  >
    See why millions of guys love heros
  </motion.h2>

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
        text: "Discreet, fast, and effective. The online visit was simple, and with the right dose I'm confident again. Shipping was quick and private."
      },
      {
        name: "George Brown",
        desc: "29, Client",
        text: "Discreet, fast, and effective. The online visit was simple, and with the right dose I'm confident again. Shipping was quick and private."
      },
      {
        name: "Yassin Abdallah",
        desc: "35, Client",
        text: "Discreet, fast, and effective. The online visit was simple, and with the right dose I'm confident again. Shipping was quick and private."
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
        className="bg-white rounded-3xl shadow-md p-7 text-center"
      >
        <p className="font-bold text-lg">{item.name}</p>
        <p className="text-gray-500 text-sm mt-1">{item.desc}</p>

        <div className="mt-4 mb-4 flex justify-center">
          <div className="w-10 h-10 rounded-full bg-[#A9C8C1] flex items-center justify-center">
            <span className="text-2xl text-white">“</span>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-gray-700">{item.text}</p>
      </motion.div>
    ))}
  </motion.div>
</motion.div>
         
        <Footer 
                  footer={global?.data?.Footer}     
                  faq={global?.data?.Faqs}      
           showForm={true}           
           data={{ 
            title: 'Start Your ED Treatment Today', 
            desc: 'Complete a quick, secure online assessment to see if treatment is right for you.' 
          }}  
        />
      </Container>
    </div>
  );
}
