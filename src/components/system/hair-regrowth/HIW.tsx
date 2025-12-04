"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { MotionImage, scaleIn } from "../weight-loss/First";

const fade:Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
}  

interface StepProps {
  number: string;
  title: string;
  desc: string;
}

export function HowItWorksText() {
  const steps: StepProps[] = [
    {
      number: "1",
      title: "Diagnose",
      desc: "Online consultation or quiz."
    },
    {
      number: "2",
      title: "Apply",
      desc: "Use products as directed."
    },
    {
      number: "3",
      title: "Nourish",
      desc: "Key ingredients activate follicles."
    },
    {
      number: "4",
      title: "Results",
      desc: "Visible hair growth in 8-12 weeks."
    }    
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-3xl md:text-6xl mb-5 md:mb-10 font-bold">How It Works</h3>

      <div className="space-y-8 mt-0">
        {steps.map((s) => (
          <Step key={s.number} {...s} />
        ))}
      </div>

      <button className="mt-4 px-6 py-3 bg-black text-white font-semibold rounded-full text-xs md:text-sm">
        Start Hair Loss Assessment
      </button>
    </div>
  );
}

function Step({ number, title, desc }: StepProps) {
  return (
    <div className="flex gap-4 items-start">
      <div>
      <div className="w-10 h-10 rounded-full bg-[#EEDCC2] flex items-center justify-center font-bold text-black text-sm">
        {number}
      </div>
      </div>
      <div>
        <p className="font-bold text-base md:text-xl">{title}</p>
        <p className="text-sm font-bold mt-1">{desc}</p>
      </div>
    </div>
  );
}


export default function HIW() {
   return (
     <div className="mt-20 md:mt-35 w-full">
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
        <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

                src="/beardedman.svg"
                alt="beardedman"
                width={700}
                height={700}
                className="w-full h-auto rounded-2xl"
              />
            </div>

            {/* DESKTOP: TEXT RIGHT */}
           <div className="hidden md:block w-[45%]">
              <HowItWorksText />
           </div>
        </motion.div>      
     </div>
   )   
}