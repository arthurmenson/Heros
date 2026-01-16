"use client";

import { motion } from "framer-motion";
import { StrapiImage } from "./StrapiImage";
import type { ButtonLink, Image as ImageType } from "@/types";
import Link from "next/link";
import { headerContainer, headerItem, fadePop } from "@/lib/motions";

export const MotionImage = motion(StrapiImage);

export interface ResultsProps {
  title: string;
  description: string;
  button?: ButtonLink;
  image?: ImageType;
}

export default function Results(props: ResultsProps) {
  const { title, description, button, image } = props;

  return (
    <div className="w-full px-4 md:px-0 mt-10 md:mt-20">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row gap-10 md:gap-24"
      >
        {/* TEXT */}
        <div className="flex-1 flex flex-col max-w-full justify-center md:max-w-[55%]">
          <motion.h2
            className="text-3xl md:text-5xl font-extrabold leading-tight"
            variants={headerItem}
          >
            {title}
          </motion.h2>

          <motion.p
            className="font-base text-sm md:text-base md:font-bold mt-4 md:mt-5 opacity-90"
            variants={headerItem}
          >
            {description}
          </motion.p>
          {button && (
            <motion.div
              className="mt-6 flex gap-4"
              variants={headerItem}
            >
              <Link
                href={button.href}
                target={button.target}
                className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-xs md:text-sm rounded-full font-bold transition-colors hover:bg-[#E6B591]"
              >
                {button.text}
              </Link>
            </motion.div>
          )}
        </div>

        {/* IMAGE */}
        {image && (
          <motion.div variants={fadePop}>
            <MotionImage
              url={image.url}
              alternativeText={title}
              className="w-[90%] mx-auto md:mx-0 max-w-full h-auto md:w-[460px] lg:w-[520px] xl:w-[580px]"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
