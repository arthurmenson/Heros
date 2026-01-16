"use client";

import { motion } from "framer-motion";
import { headerContainer, headerItem } from "@/lib/motions";

export default function ContactForm() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 my-20 md:my-[200px]">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="w-[840px] max-w-full mx-auto content-center"
      >
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold leading-snug"
          variants={headerItem}
        >
          {"Thank you for contacting us!"}
        </motion.h2>

        <motion.p
          className="mt-3 text-sm md:text-base text-gray-600 font-medium"
          variants={headerItem}
        >
          {"We appreciate you reaching out. We'll get back to you shortly."}
        </motion.p>
      </motion.div>
    </div>
  );
}
