"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const fadePop: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45 }
  }
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 }
  }
};

const staggerParent: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export default function RechargeMobile() {
  return (
    <motion.div
      className="w-full md:hidden px-2"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={staggerParent}
    >
      {/* LOGO */}
      <motion.div variants={fadePop}>
        <Image
          src="/heros.svg"
          width={350}
          height={100}
          alt="heros"
          className="m-auto"
        />
      </motion.div>

      {/* HEADINGS */}
      <motion.h3 variants={fadePop} className="mt-5 font-semibold text-3xl text-center">
        Recharge Your Cells.
      </motion.h3>

      <motion.h4 variants={fadePop} className="mt-1.5 font-semibold text-lg text-center">
        Advanced NAD+ Therapy.
      </motion.h4>

      <motion.p
        variants={fadePop}
        className="mt-3.5 text-center text-gray-500 leading-snug"
      >
        Clinically proven NAD+ therapy for energy, repair, and longevity.
      </motion.p>

      {/* HERO IMAGE — soft slide up */}
      <motion.div variants={slideUp}>
        <Image
          src="/rechargemobile.svg"
          width={350}
          height={100}
          alt="NAD+ recharge"
          className="mx-auto mt-6 w-full h-auto"
        />
      </motion.div>

      {/* BENEFITS LIST — stagger fadePop */}
      <motion.ul variants={staggerParent} className="mt-14 space-y-3">
        {[
          "Increase cellular energy by up to 300%",
          "Enhanced DNA repair & cellular regeneration",
          "Supports healthy aging & longevity"
        ].map((text, index) => (
          <motion.li
            key={index}
            variants={fadePop}
            className="flex items-center gap-2 font-bold opacity-70"
          >
            <span className="w-4 h-4 rounded-full bg-[#BD8A56] text-white flex items-center justify-center text-[10px]">
              ✓
            </span>
            {text}
          </motion.li>
        ))}
      </motion.ul>

      {/* BUTTONS — still animated, TS-safe */}
      <motion.div
        variants={staggerParent}
        className="mt-8 flex flex-col gap-3 w-full"
      >
        <motion.div variants={fadePop}>
          <Link
            href="https://intake.heroshealth.com/start-online-visit/ed"
            target="_blank"
            className="shadow-sm w-full flex justify-center items-center gap-2 bg-[#BD8A56] text-white text-normal px-4 py-4 font-bold rounded-full"
          >
            Start NAD+ Assessment <ArrowRight className="size-4" />
          </Link>
        </motion.div>

        <motion.div variants={fadePop}>
          <Link
            href="https://intake.heroshealth.com/start-online-visit/ed"
            target="_blank"
            className="
              flex w-full justify-center items-center text-gray-500 text-normal px-4 py-4 font-bold rounded-full outline
            "
          >
            How NAD+ Works
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
