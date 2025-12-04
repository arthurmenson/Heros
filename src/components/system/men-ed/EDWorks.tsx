"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { useState } from "react";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

const fade:Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const features = [
  {
    icon: "/girlhuggingnotstretchedicons1.svg",
    text: "Fast & long-lasting action ",
    more: [
      "- Starts working in 20-30 minutes after taking.",  
      "- Effects last up to 36 hours, allowing for a more natural and spontaneous experience."
    ]
  },
  {
    icon: "/girlhuggingnotstretchedicons2.svg",
    text: "Stronger, more reliable erections.", 
    more: [
      "Backed by clinical research and prescribed by licensed providers for safe, effective results."
    ]
  },
  {
    icon: "/girlhuggingnotstretchedicons3.svg",
    text: "Clinically proven & safe formulas.",
    more: [
      "Backed by clinical research and prescribed by licensed providers for safe, effective results."
    ]
  },
  {
    icon: "/girlhuggingnotstretchedicons4.svg",
    text: "Boosts confidence & stamina.",
    more: [
      "Backed by clinical research and prescribed by licensed providers for safe, effective results."
    ]
  }
];

export default function EDWorks() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div className="w-full mb-28 mt-20 md:mt-32 space-y-28">
      {/* TITLE */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fade}
      >
        <h2 className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight">
          Why ED Medication
          <br />
          Works
        </h2>

        <p className="font-medium mt-5 text-sm md:text-base text-center mb-3 text-gray-500 max-w-xl mx-auto">
          ED is common and highly treatable. Modern medications improve blood
          flow so you can get and stay hard when it matters.
        </p>
      </motion.div>

{/* =======================================================
    SECTION 1 — FEATURES + GIRL HUGGING (UPDATED ANIMATIONS)
======================================================== */}
<motion.div
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.2 }}
  className="grid md:grid-cols-2 gap-10 md:gap-20 px-4 md:px-20 items-start"
>
  {/* FEATURES */}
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

  {/* GIRL HUGGING IMAGE — FADE OUT/IN ON FEATURE CHANGE */}
  <motion.div variants={fade} className="order-2 md:order-1">
    <motion.div
      key={activeFeature} // KEY TRICK = animates on active change
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
     
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}

        src="/girlhuggingnotstretched.svg"
        alt="girl hugging"
        width={800}
        height={800}
        className="w-full h-auto rounded-2xl"
      />
    </motion.div>
  </motion.div>
</motion.div>


      {/* =======================================================
          SECTION 2 — HOW IT WORKS
      ======================================================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fade}
        className="bg-[#F6EFE7] rounded-3xl px-5 md:px-14 py-10 md:py-16 
                   flex flex-col md:flex-row items-center gap-10 md:gap-20"
      >
        {/* MOBILE: TEXT FIRST */}
        <div className="md:hidden w-full">
          <HowItWorksText />
        </div>

        {/* LEFT IMAGES */}
        <div className="relative w-full md:w-[48%]">
       
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/makeout1.svg"
            alt="makeout"
            width={700}
            height={700}
            className="w-full h-auto rounded-2xl"
          />

      
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/menmeds.svg"
            alt="men meds"
            width={240}
            height={240}
            className="hidden md:block absolute -bottom-10 -left-10 rounded-xl shadow-xl"
          />
        </div>

        {/* DESKTOP: TEXT RIGHT */}
        <div className="hidden md:block w-[45%]">
          <HowItWorksText />
        </div>

        {/* MOBILE: MEDS IMAGE FULL WIDTH BELOW TEXT */}
        <div className="md:hidden w-full mt-6">
        
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/menmeds.svg"
            alt="men meds"
            width={600}
            height={400}
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </motion.div>

      {/* =======================================================
          SECTION 3 — RESULTS
      ======================================================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="px-6 md:px-20 flex flex-col md:flex-row items-center gap-14"
      >
        {/* LEFT TEXT */}
        <motion.div variants={fade} className="md:w-1/2">
                 <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-3xl md:text-5xl font-semibold">Results</motion.h2>

                 <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="mt-4 text-gray-600 font-medium leading-relaxed">
            Most men notice improved erections with the first doses. Your
            provider will fine-tune the medication and dose for effectiveness
            and minimal side effects. Individual results vary.
          </motion.p>

                 <motion.button
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="mt-6 px-6 py-3 bg-black text-white font-semibold rounded-full text-xs md:text-sm">
            Start Comprehensive Assessment
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div variants={fade} className="md:w-1/2">
       
<MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/mensedcompiled.svg"
            width={700}
            height={700}
            alt="results"
            className="w-full h-auto rounded-2xl"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   HOW IT WORKS TEXT BLOCK
========================================================= */

interface StepProps {
  number: string;
  title: string;
  desc: string;
}

export function HowItWorksText() {
  const steps: StepProps[] = [
    {
      number: "1",
      title: "Take a free, online assessment",
      desc: "Answer a few questions about your symptoms and health history."
    },
    {
      number: "2",
      title: "Connect with a provider",
      desc: "A licensed medical provider will determine if treatment is right for you."
    },
    {
      number: "3",
      title: "Get treatment delivered",
      desc: "If prescribed, your treatment ships discreetly to your door, for free."
    }
  ];

  return (
    <div className="space-y-6">
             <motion.h3
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
className="text-3xl md:text-6xl mb-5 md:mb-10 font-bold">How It Works</motion.h3>

      <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="space-y-8 mt-0">
        {steps.map((s) => (
          <Step key={s.number} {...s} />
        ))}
      </motion.div>

           <motion.button
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="mt-4 px-6 py-3 bg-black text-white font-semibold rounded-full text-xs md:text-sm">
        Start Comprehensive Assessment
      </motion.button>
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
        <p className="font-bold text-base md:text-lg">{title}</p>
        <p className="text-sm text-gray-600 mt-1">{desc}</p>
      </div>
    </div>
  );
}
