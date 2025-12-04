"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

export default function MobileOnly() {
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("6");
  const [weight, setWeight] = useState("201");
  const [unit, setUnit] = useState("lbs");

  const heightMeters =
    ((parseInt(feet) * 12 + parseInt(inches)) * 0.0254) || 0;

  const weightKg =
    unit === "lbs"
      ? parseFloat(weight || "0") * 0.453592
      : parseFloat(weight || "0");

  const bmi = heightMeters > 0 ? weightKg / (heightMeters * heightMeters) : 0;

  const getCategory = () => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  const category = getCategory();

  // SVG gauge animation
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    setPercent(Math.min(bmi / 40, 1));
  }, [bmi]);

  const radius = 90;
  const circumference = Math.PI * radius;
  const offset = circumference - circumference * percent;

  const skewIn: Variants = {
  hidden: { opacity: 0, y: 30, skewY: 4, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    skewY: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

  return (
    <div className="w-full md:hidden">

      {/* =======================================================
          SECTION 1 — BMI CHECKER
      ======================================================== */}
     <motion.div
  className="w-full mt-6"
  variants={skewIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
>
        <h3 className="font-semibold text-xl text-center">
          Check Your BMI in seconds
        </h3>
        <p className="font-semibold text-sm text-center opacity-80">
          A simple first step toward your GLP-1 journey.
        </p>

        <div className="bg-[#FBFBFB] rounded-xl w-full p-5 mt-4 shadow-sm">

          {/* SVG GAUGE */}
          <div className="flex flex-col items-center relative">
            <svg width="230" height="130" viewBox="0 0 230 130">
              <path
                d="M15 115 A100 100 0 0 1 215 115"
                fill="none"
                stroke="#79D1C4"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <path
                d="M15 115 A100 100 0 0 1 215 115"
                fill="none"
                stroke="#0E8279"
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 0.8s ease" }}
              />
            </svg>

            <div className="text-3xl font-semibold -mt-12">
              {bmi ? bmi.toFixed(1) : "0.0"}
            </div>

            <div className="mt-1 px-3 py-1 bg-[#E1F7F5] text-[#0E8279] text-xs rounded-full font-medium">
              {category}
            </div>
          </div>

          {/* HEIGHT + WEIGHT */}
          <p className="text-center font-medium mt-6 mb-3">What is your height?</p>

          {/* Labels */}
          <div className="grid grid-cols-2 text-center mb-1">
            <span className="text-xs opacity-80">Feet</span>
            <span className="text-xs opacity-80">Inches</span>
          </div>

          {/* Height Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <Select onValueChange={setFeet} defaultValue={feet}>
              <SelectTrigger className="bg-white h-12 rounded-lg border w-full">
                <SelectValue placeholder="Feet" />
              </SelectTrigger>
              <SelectContent>
                {[4, 5, 6, 7].map((v) => (
                  <SelectItem key={v} value={String(v)}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={setInches} defaultValue={inches}>
              <SelectTrigger className="bg-white h-12 rounded-lg border w-full">
                <SelectValue placeholder="Inches" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }).map((_, i) => (
                  <SelectItem key={i} value={String(i)}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Labels */}
          <div className="grid grid-cols-2 text-center mt-5 mb-1">
            <span className="text-xs opacity-80">Weight</span>
            <span className="text-xs opacity-80">Unit</span>
          </div>

          {/* Weight Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              className="bg-white h-9 rounded-lg border w-full"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Weight"
            />

            <Select onValueChange={setUnit} defaultValue={unit}>
              <SelectTrigger className="bg-white h-12 rounded-lg border w-full">
                <SelectValue placeholder="Unit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lbs">lbs</SelectItem>
                <SelectItem value="kg">kg</SelectItem>
              </SelectContent>
            </Select>
          </div>

        </div>
      </motion.div>
      
      {/* =======================================================
          SECTION 2 — WEIGHT-LOSS CARD (OVERLAP VERSION)   
         ======================================================== */}
      <div className="w-full mt-8">
       <div className="bg-[#ADC9C4] rounded-3xl p-6 pb-14 relative overflow-hidden shadow-md">
        <motion.div
         className="text-center"
         initial={{ opacity: 0, scale: 0.9 }}
         whileInView={{ opacity: 1, scale: 1 }}
         transition={{ duration: 0.5, ease: "easeOut" }}
         viewport={{ once: true, amount: 0.3 }} 
       >
         <h3 className="text-3xl font-semibold leading-tight text-white">
           Your weight-loss <br /> journey starts here.
         </h3>
         <h3 className="mt-5 text-2xl font-bold text-black leading-tight">
           Clinically proven <br /> weight loss
         </h3>
       </motion.div>
       <div className="flex justify-between items-end mt-2 relative">
         <div className="relative -mt-6 ml-1">
           <Image
             width={120}
             height={120}
             src="/zepbound.svg"
             alt="Zepbound injection"
             className="w-36 h-auto drop-shadow-md"
           />
         </div>
         <div className="absolute right-2 flex flex-col items-start bottom-11">
             <a
               href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
               target="_blank"
               className="bg-black text-white px-5 py-2 rounded-full text-xs flex items-center gap-2"
             >
               Start GLP-1 Assessment →
             </a>
             <p className="mt-2 ml-3 font-bold text-xs opacity-80 whitespace-nowrap">
               No insurance needed
             </p>
           </div>
         </div>
         <Image
           width={100}
           height={100}
           src="/herostext.avif"
            alt="heros watermark"
           className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full"
         />
       </div>
     </div>

     <motion.div
      className="bg-[#FBFBFB] rounded-xl w-full p-5 mt-5"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}  
     >

       <h3 className='text-3xl font-semibold'>
         <span className='text-[#816F4B]'>h</span>
         <span className='text-[#816F4B]'>e</span>
         <span className='text-[#816F4B]'>r</span>
         os.
       </h3>
       <p className='font-medium mt-7 text-sm'>
         “Fantastic product. I {"wasn't"} sure 
         when I ordered them but I have to say {"it's"} without any doubts the best purchase of this year.”
       </p>
       <div className="flex items-center gap-2 mt-7">
         <Image src="/alyssa.svg" alt="alyssa" width={50} height={50} />
         <div>
           <span className='font-bold'>Alyssa,</span> 
           <span className='text-xs'>&nbsp; Verified Patient</span>
         </div>  
       </div>
     </motion.div>
    </div>
  );
}
