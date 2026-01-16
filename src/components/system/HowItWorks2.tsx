"use client";

import { motion } from "framer-motion";
import { Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface HIW2Card {
  title: string;
  description: string;
  image: ImageType;
}

export interface HowItWorks2Props {
  title: string;
  description: string;
  cards: HIW2Card[];
}

/*
cards = [
  {
    title: "Reduces hunger",
    desc: "Helps control calorie intake.",
    src: "/htpw1.avif",
  },
  {
    title: "Enhances fat breakdown",
    desc: "Helps control calorie intake.",
    src: "/htpw2.avif",
  },
  {
    title: "Reduces hunger",
    desc: "Helps control calorie intake.",
    src: "/htpw3.avif",
  },
  {
    title: "Reduces hunger",
    desc: "Helps control calorie intake.",
    src: "/htpw4.avif",
  },
]
*/

export default function HowItWorks2({
  title,
  description,
  cards,
}: HowItWorks2Props) {
  return (
    <div className="mt-20 px-1 md:px-10">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          className="text-3xl md:text-5xl font-semibold leading-tight"
          variants={headerItem}
        >
          {title}
        </motion.h2>
        <motion.div
          className="text-sm md:text-base mt-5 mb-4"
          dangerouslySetInnerHTML={{ __html: description }}
          variants={headerItem}
        ></motion.div>
      </motion.div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-9"
      >
        {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className="flex flex-col justify-between bg-[#F7F7F7] outline p-4 rounded-2xl outline-gray-200"
          >
            <div>
              <h5 className="font-bold text-lg">{card.title}</h5>
              <p className="font-base">{card.description}</p>
            </div>
            {card.image && (
              <StrapiImage
                url={card.image.url}
                alternativeText={card.title}
                className="w-full h-auto mx-auto mt-5"
              />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
