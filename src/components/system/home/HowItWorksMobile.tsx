"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { HowItWorksMobileProps } from "@/types";

const fadePop: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

const staggerParent: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const defaultProps: HowItWorksMobileProps = {
  title: "How It Works",
  steps: [
    {
      num: 1,
      title: "Take a free, online assessment",
      desc: "Answer a few questions about your symptoms and health history."
    },
    {
      num: 2,
      title: "Connect with a provider",
      desc: "A licensed medical provider will determine if treatment is right for you."
    },
    {
      num: 3,
      title: "Get treatment delivered",
      desc: "If prescribed, your treatment ships discreetly to your door, for free."
    }
  ],
  button: {
    href: "/",
    text: "Get Started"
  }
};

export default function HowItWorksMobile({
  title = defaultProps.title,
  steps = defaultProps.steps,
  button = defaultProps.button
}: HowItWorksMobileProps = defaultProps) {
  return (
    <motion.div
      className="w-full md:hidden px-5 mt-15"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerParent}
    >
      {/* ---------------- HEADER ---------------- */}
      {title && (
        <motion.h2
          variants={fadePop}
          className="text-3xl font-extrabold mb-8 text-center"
        >
          {title}
        </motion.h2>
      )}

      {/* ---------------- STEPS ---------------- */}
      {steps && steps.length > 0 && (
        <motion.div variants={staggerParent} className="space-y-8">
          {steps.map((step, i) => (
          <motion.div key={i} variants={fadePop} className="flex gap-4 items-start">
            
            {/* STEP NUMBER BUBBLE */}
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-[#F4DAB5] text-black font-bold text-lg shrink-0">
              {step.num}
            </div>

            {/* TEXT */}
            <div>
              <h3 className="font-extrabold text-lg leading-snug">{step.title}</h3>
              <p className="text-sm text-gray-600 mt-1 leading-snug font-medium">
                {step.desc}
              </p>
            </div>

          </motion.div>
          ))}
        </motion.div>
      )}

      {/* ---------------- BUTTON ---------------- */}
      {button && (
        <motion.div variants={fadePop} className="mt-10 mb-8">
          <Link
            href={button.href}
            className="w-full block bg-black text-white text-center py-4 rounded-full font-semibold text-lg"
          >
            {button.text}
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
