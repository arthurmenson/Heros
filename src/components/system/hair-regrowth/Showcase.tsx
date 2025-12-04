"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { scaleIn, slideIn } from "../weight-loss/First";

const fade: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.22, delayChildren: 0.1 }
  }
};

const cards = [
  {
    beforeAfter: ["/hlshowcase1.avif", "/hlshowcase2.avif"],
    text:
      "Using the finasteride and minoxidil spray has truly been a game-changer. Not only have I seen tremendous results in my hair loss journey, but being able to tackle two of my daily hair loss steps in a few sprays makes life so much easier.",
    name: "Eric Hall",
    role: "Verified review",
    avatar: "/hlprofile1.avif"
  },
  {
    beforeAfter: ["/hlshowcase3.avif", "/hlshowcase4.avif"],
    text:
      "Using the finasteride and minoxidil spray has truly been a game-changer. Not only have I seen tremendous results in my hair loss journey, but being able to tackle two of my daily hair loss steps in a few sprays makes life so much easier.",
    name: "Eric Hall",
    role: "Verified review",
    avatar: "/hlprofile2.avif"
  },
  {
    beforeAfter: ["/hlshowcase5.avif", "/hlshowcase6.avif"],
    text:
      "Using the finasteride and minoxidil spray has truly been a game-changer. Not only have I seen tremendous results in my hair loss journey, but being able to tackle two of my daily hair loss steps in a few sprays makes life so much easier.",
    name: "Eric Hall",
    role: "Verified review",
    avatar: "/hlprofile3.avif"
  }
];

export default function Showcase() {
  return (
    <div className="w-full mt-16 md:mt-28 mb-20 px-4 md:px-10">

      {/* ============================ HEADER ============================ */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={fade}
        className="text-center max-w-3xl mx-auto"
      >
        
       <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Science-Backed Ingredients <br /> for Hair Regrowth
        </motion.h2>

        
       <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="mt-5 text-sm md:text-base text-gray-600 font-medium">
          Our products are formulated with clinically proven, potent ingredients that
          stimulate hair growth, prevent hair loss, and restore thickness. Here are the
          key active components and how they work:
        </motion.p>

      {/* ============================ CTA BUTTON ============================ */}
 <motion.div
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
        className="flex justify-center mt-10"
      >
        <button className="bg-black text-white text-sm md:text-base rounded-full px-8 py-3 font-semibold hover:bg-opacity-80 transition">
          Start Hair Loss Assessment
        </button>
      </motion.div>        
      </motion.div>

      {/* ============================ CARDS ============================ */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12"
      >
        {cards.map((c, i) => (
          <motion.div
            key={i}
            variants={fade}
            className="bg-white rounded-3xl shadow-md p-6 flex flex-col"
          >
            {/* BEFORE & AFTER IMAGES */}
            <div className="grid grid-cols-2 gap-1 mb-5">
              <Image
                src={c.beforeAfter[0]}
                alt="before"
                width={500}
                height={500}
                className="w-full h-[230px] md:h-[250px] object-cover rounded-tl-2xl rounded-bl-2xl rounded-br-none rounded-tr-none"
              />
              <Image
                src={c.beforeAfter[1]}
                alt="after"
                width={500}
                height={500}
                className="w-full h-[230px] md:h-[250px] object-cover rounded-tr-2xl rounded-br-2xl rounded-tl-none rounded-bl-none"
              />
            </div>

            {/* TEXT */}
            <p className="text-sm font-medium leading-relaxed mb-5">
              {c.text}
            </p>

            {/* PROFILE */}
            <div className="flex items-center gap-1 mt-auto">
              <Image
                src={c.avatar}
                alt={c.name}
                width={45}
                height={45}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold text-sm">{c.name}</p>
                <p className="text-xs font-bold text-gray-500">{c.role}</p>
              </div>
            </div>

            {/* DISCLAIMER */}
            <p className="text-[11px] text-gray-500 italic mt-4 leading-tight">
              Images are illustrative only and not of actual patients.
              <br />
              Results vary by individual.
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
