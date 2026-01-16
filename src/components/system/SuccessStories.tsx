"use client";

import { motion } from "framer-motion";
import { Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface SuccessCard {
  avatar?: ImageType;
  name: string;
  details: string;
  description: string;
}

export interface Digit {
  title: string;
  value: string;
}

export interface SuccessStoriesProps {
  title: string;
  description: string;
  cards: SuccessCard[];
  digits: Digit[];
}

/*
cards = [
  {
    src: "ssforwlrv1.svg",
    title: "Jennifer K.",
    loss: "Lost 31 lbs in 12 weeks",
    desc: `"I've tried everything - this is the only program that actually worked. The medication made all the difference in controlling my appetite. Down 31 lbs and feeling amazing!"`,
  },
  {
    src: "ssforwlrv2.svg",
    title: "Michael R.",
    loss: "Lost 42 lbs in 16 weeks",
    desc: `"The coaching calls kept me motivated and the medication made it so much easier to stick to my plan. 42 lbs down and my energy is through the roof!"`,
  },
  {
    src: "ssforwlrv3.svg",
    title: "Lisa P.",
    loss: "Lost 28 lbs in 10 weeks",
    desc: `"Finally a program that understands the science behind weight loss. The medical approach made all the difference. Highly recommend!"`,
  },
]
*/

/*
digits = [
  {
    title: "25,000+",
    value: "Happy Patients",
  },
  {
    title: "4.9/5",
    value: "Average Rating",
  },
  {
    title: "94%",
    value: "Success Rate",
  },
  {
    title: "30-Day",
    value: "Money Back",
  },
]
*/

export default function SuccessStories({
  title,
  description,
  cards,
  digits,
}: SuccessStoriesProps) {
  return (
    <div className="py-10 md:py-20 px-0 md:px-10">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full md:w-[40%] mx-auto"
      >
        <motion.h2
          className="text-3xl md:text-4xl font-semibold leading-tight text-center"
          variants={headerItem}
        >
          {title}
        </motion.h2>
        <motion.p
          className="text-sm md:text-base opacity-80 mt-4 mb-5 text-center"
          dangerouslySetInnerHTML={{ __html: description }}
          variants={headerItem}
        ></motion.p>
      </motion.div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-8 border-b border-gray-200 pb-10"
      >
        {cards.map((card, i) => (
          <motion.div
            className="bg-white shadow-lg rounded-2xl p-7 outline outline-gray-200"
            key={i}
            variants={fadePop}
          >
            <div className="flex items-start gap-3">
              {card.avatar && (
                <StrapiImage
                  url={card.avatar.url}
                  alternativeText={card.name}
                  className="rounded-full w-[50px] h-[50px] object-cover"
                />
              )}
              <div>
                <div className="text-sm md:text-base font-bold">
                  {card.name}
                </div>
                <div className="text-xs md:text-sm text-[#4CAF50]">
                  {card.details}
                </div>
              </div>
            </div>
            <div className="text-sm mt-5">⭐⭐⭐⭐⭐</div>
            <p className="mt-5 text-sm md:text-base">{card.description}</p>
          </motion.div>
        ))}
      </motion.div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-10 gap-8 md:gap-14 flex items-center flex-wrap justify-center"
      >
        {digits.map((digit, i) => (
          <motion.div key={i} variants={fadePop}>
            <div className="text-center text-lg md:text-2xl font-[800] text-[#2E7D32]">
              {digit.title}
            </div>
            <div className="text-center text-sm text[#666666]">{digit.value}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
