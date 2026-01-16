"use client";

import { motion } from "framer-motion";
import { ButtonLink, Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import Link from "next/link";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface ShowcaseCard {
  before?: ImageType;
  after?: ImageType;
  text: string;
  name: string;
  role: string;
  disclaimer?: string;
  avatar?: ImageType;
}

const defaultCards: ShowcaseCard[] = [
  {
    // before: "/hlshowcase1.avif",
    // after: "/hlshowcase2.avif",
    text: "Using the finasteride and minoxidil spray has truly been a game-changer. Not only have I seen tremendous results in my hair loss journey, but being able to tackle two of my daily hair loss steps in a few sprays makes life so much easier.",
    name: "Eric Hall",
    role: "Verified review",
    disclaimer: "",
    // avatar: "/hlprofile1.avif",
  },
  {
    // before: "/hlshowcase3.avif",
    // after: "/hlshowcase4.avif",
    text: "Using the finasteride and minoxidil spray has truly been a game-changer. Not only have I seen tremendous results in my hair loss journey, but being able to tackle two of my daily hair loss steps in a few sprays makes life so much easier.",
    name: "Eric Hall",
    role: "Verified review",
    // avatar: "/hlprofile2.avif",
  },
  {
    // before: "/hlshowcase5.avif",
    // after: "/hlshowcase6.avif",
    text: "Using the finasteride and minoxidil spray has truly been a game-changer. Not only have I seen tremendous results in my hair loss journey, but being able to tackle two of my daily hair loss steps in a few sprays makes life so much easier.",
    name: "Eric Hall",
    role: "Verified review",
    // avatar: "/hlprofile3.avif",
  },
];

export interface ShowcaseProps {
  title: string;
  description: string;
  button?: ButtonLink;
  cards: ShowcaseCard[];
}

const defaultProps: ShowcaseProps = {
  title: "Science-Backed Ingredients <br /> for Hair Regrowth",
  description: `
    Our products are formulated with clinically proven, potent ingredients
    that stimulate hair growth, prevent hair loss, and restore thickness.
    Here are the key active components and how they work:
  `,
  button: {
    text: "Start Hair Loss Assessment",
    href: "/"
  },
  cards: defaultCards
}

export default function Showcase({
  title = defaultProps.title,
  description = defaultProps.description,
  button = defaultProps.button,
  cards = defaultProps.cards
}: ShowcaseProps = defaultProps) {
  return (
    <div className="w-full mt-16 md:mt-28 mb-20 px-4 md:px-10">
      {/* ============================ HEADER ============================ */}
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center max-w-3xl mx-auto"
      >
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold leading-tight"
          dangerouslySetInnerHTML={{__html: title}}
          variants={headerItem}
        ></motion.h2>

        <motion.p
          className="mt-5 text-sm md:text-base text-gray-600 font-medium"
          variants={headerItem}
        >
          {description}
        </motion.p>

        {/* ============================ CTA BUTTON ============================ */}
        {button && (
          <motion.div
            className="flex justify-center mt-10"
            variants={headerItem}
          >
            <Link
              className="bg-black text-white text-sm md:text-base rounded-full px-8 py-3 font-semibold hover:bg-opacity-80 transition"
              href={button.href}
              target={button.target}
            >
              {button.text}
            </Link>
          </motion.div>
        )}
      </motion.div>

      {/* ============================ CARDS ============================ */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12"
      >
        {cards.map((c, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className="bg-white rounded-3xl shadow-md p-6 flex flex-col"
          >
            {/* BEFORE & AFTER IMAGES */}
            <div className="grid grid-cols-2 gap-1 mb-5">
              {c.before && (
                <StrapiImage
                  url={c.before.url}
                  alternativeText="before"
                  className="w-full h-[230px] md:h-[250px] object-cover rounded-tl-2xl rounded-bl-2xl rounded-br-none rounded-tr-none"
                />
              )}
              {c.after && (
                <StrapiImage
                  url={c.after.url}
                  alternativeText="after"
                  className="w-full h-[230px] md:h-[250px] object-cover rounded-tr-2xl rounded-br-2xl rounded-tl-none rounded-bl-none"
                />
              )}
            </div>

            {/* TEXT */}
            <p className="text-sm font-medium leading-relaxed mb-5">{c.text}</p>

            {/* PROFILE */}
            <div className="flex items-center gap-1 mt-auto">
              {c.avatar && (
                <StrapiImage
                  url={c.avatar.url}
                  alternativeText={c.name}
                  className="rounded-full h-[48px] w-[48px]"
                />
              )}
              <div>
                <p className="font-semibold text-sm">{c.name}</p>
                <p className="text-xs font-bold text-gray-500">{c.role}</p>
              </div>
            </div>

            {/* DISCLAIMER */}
            {c.disclaimer && (
              <p
                className="text-[11px] text-gray-500 italic mt-4 leading-tight"
                dangerouslySetInnerHTML={{ __html: c.disclaimer }}
              ></p>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
