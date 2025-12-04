
"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { fadePop, MotionImage, scaleIn, slideIn } from "./First";
import { useState } from "react";

const fade:Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
}  

const features = [
  {
    icon: "/goodskinhit1.svg",
    text: "Suppressing appetite",
    more: [
      "GLP-1 medications reduce hunger signals from your brain, making portion control effortless. 89% of patients report significantly reduced cravings within the first week."
    ]
  },
  {
    icon: "/goodskinhit2.svg",
    text: "Boosting fat burning", 
    more: [
      "Prescription medications increase thermogenesis, helping your body burn stored fat more efficiently. Clinical studies show 2-3x faster fat loss compared to diet alone."
    ]
  },
  {
    icon: "/goodskinhit3.svg",
    text: "Regulating metabolism",
    more: [
      "Our medications work with your body's natural metabolic processes to optimize insulin sensitivity and glucose utilization, addressing the hormonal imbalances that make weight loss difficult."
    ]
  },
  {
    icon: "/goodskinhit4.svg",
    text: "Supporting long-term weight management",
    more: [
      "Beyond initial weight loss, our comprehensive program includes lifestyle coaching and medical support to help you maintain your results long-term. 78% of patients maintain their weight loss after 2 years."
    ]
  }
];

type ChildProps = {
  activeFeature: number;
  setActiveFeature: React.Dispatch<React.SetStateAction<number>>;
};

function HowItWorksText({ activeFeature, setActiveFeature }: ChildProps) {
   return (
     <motion.div variants={fade} className="space-y-4 order-1 md:order-2">
       {features.map((f, i) => {
         const isActive = i === activeFeature;
         return (
           <button
             key={i}
             type="button"
             onClick={() => setActiveFeature(i)}
             className={[
               "w-full text-left flex gap-3 md:gap-4 border-b-2 px-3 py-3 md:px-5 md:py-4 transition-all cursor-pointer",
               isActive
                 ? "border-black opacity-100 items-start"
                 : "border-gray-200 opacity-50 hover:opacity-80 items-center"
             ].join(" ")}
           >
             <Image
               src={f.icon}
               alt="feature-icon"
               width={45}
               height={45}
               className="shrink-0 mt-1"
             />
   
             <div>
               {/* Title */}
               <p className="font-bold text-base md:text-xl leading-relaxed">
                 {f.text}
               </p>
   
               {/* EXPANDED MORE TEXT — slide + fade */}
               {isActive && f.more && (
                 <motion.div
                   key={i} // forces re-animation
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   transition={{ duration: 0.35, ease: "easeOut" }}
                   className="font-normal text-base md:text-xl leading-relaxed mt-4"
                 >
                   {f.more.map((n, idx) => (
                     <span key={idx}>
                       {n}
                       <br />
                     </span>
                   ))}
                 </motion.div>
               )}
             </div>
           </button>
         );
       })}
     </motion.div>
  ) 
}

export default function Solutions() {
   const [activeFeature, setActiveFeature] = useState(0);
   return (
      <div className="mt-20 md:mt-35 px-5 md:px-10 py-7 md:py-10 ">
           <motion.h4
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-3xl md:text-4xl font-semibold leading-tight text-center w-full md:w-[40%] mx-auto">
            The Science-Backed Solution to Stubborn Weight
         </motion.h4>
        
<motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-sm md:text-base mt-8 w-full md:w-[45%] mx-auto">
           Our clinically proven prescription medications target the root causes that make weight loss difficult, helping you achieve sustainable results:
         </motion.div>    
        
<motion.div
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }} className="text-xs opacity-60 mt-7 mb-5 text-center w-full md:w-[40%] mx-auto">
            Clinical studies show patients lose an average of 15-22% of their body weight when combining prescribed medications with lifestyle coaching over 6 months.
         </motion.div>  
         <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fade}
            className="flex flex-col md:flex-row items-center gap-10 md:gap-20 mt-20"
         >
           {/* MOBILE: TEXT FIRST */}
           <div className="md:hidden w-full">
            <HowItWorksText activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
           </div>

           {/* IMAGE (show only once on mobile + desktop) */}
           <div className="relative w-full md:w-[48%]">
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
               src="/girlprogress.svg"
               alt="girlprogress.svg"
               width={700}
               height={700}
               className="w-full h-auto rounded-2xl"
             />
           </div>

           {/* DESKTOP: TEXT RIGHT */}
           <div className="hidden md:block w-[45%]">
              <HowItWorksText activeFeature={activeFeature} setActiveFeature={setActiveFeature}  />
           </div>
      </motion.div>
     </div>
   )
}