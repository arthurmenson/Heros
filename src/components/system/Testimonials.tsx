"use client";

import { motion } from "framer-motion";
import { Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface Testimonial {
  image?: ImageType;
  name: string;
  desc: string;
  text: string;
}

export interface TestimonialsProps {
  title: string;
  items: Testimonial[];
}

export default function Testimonials({title, items}: TestimonialsProps) {
  return (
    <div className="w-full mt-28 mb-30">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight"
          variants={headerItem}
        >
          {title}
        </motion.h2>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4"
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className="bg-[#FAFAFA] rounded-3xl border border-gray-200 p-7 text-center"
          >
            {item.image && (
              <StrapiImage
                url={item.image.url}
                alternativeText={item.name}
                className="mx-auto mb-5"
              />
            )}
            <p className="font-bold text-lg">{item.name}</p>
            <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
            <div className="mt-4 mb-4 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-[#A9C8C1] flex items-center justify-center">
                <span className="text-2xl text-black">“</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed font-medium">
              {item.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
