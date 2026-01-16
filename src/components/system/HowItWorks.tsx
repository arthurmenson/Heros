"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

interface StepProps {
  num: string;
  title: string;
  desc: string;
}

export interface HowItWorksTextProps {
  title?: string;
  steps?: StepProps[];
  button?: ButtonLink;
}

const defaultHowItWorksTextProps: HowItWorksTextProps = {
  title: "How It Works",
  steps: [
    {
      num: "1",
      title: "Take a free, online assessment",
      desc: "Answer a few questions about your symptoms and health history.",
    },
    {
      num: "2",
      title: "Connect with a provider",
      desc: "A licensed medical provider will determine if treatment is right for you.",
    },
    {
      num: "3",
      title: "Get treatment delivered",
      desc: "If prescribed, your treatment ships discreetly to your door, for free.",
    },
  ],
  button: {
    href: "/",
    text: "Start Comprehensive Assessment",
  },
};

export function HowItWorksText({
  title = defaultHowItWorksTextProps.title,
  steps = defaultHowItWorksTextProps.steps,
  button = defaultHowItWorksTextProps.button,
}: HowItWorksTextProps = defaultHowItWorksTextProps) {
  return (
    <div className="space-y-6">
      {title && (
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h3
            className="text-3xl md:text-6xl mb-5 md:mb-10 font-bold"
            variants={headerItem}
          >
            {title}
          </motion.h3>
        </motion.div>
      )}

      {steps && steps.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8 mt-0"
        >
          {steps.map((s) => (
            <motion.div key={s.num} variants={fadePop}>
              <Step {...s} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {button && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 flex"
        >
          <Link
            className="px-6 py-3 bg-black text-white font-semibold rounded-full text-xs md:text-sm transition-colors hover:bg-[#E6B591]"
            href={button.href}
            target={button.target}
          >
            {button.text}
          </Link>
        </motion.div>
      )}
    </div>
  );
}

function Step({ num, title, desc }: StepProps) {
  return (
    <div className="flex gap-4 items-start">
      <div>
        <div className="w-10 h-10 rounded-full bg-[#EEDCC2] flex items-center justify-center font-bold text-black text-sm">
          {num}
        </div>
      </div>
      <div>
        <p className="font-bold text-base md:text-lg">{title}</p>
        <p className="text-sm text-gray-600 mt-1">{desc}</p>
      </div>
    </div>
  );
}

export interface HowitWorksProps {
  title?: string;
  steps?: StepProps[];
  button?: ButtonLink;
  image?: ImageType;
}

const defaultHowitWorksProps: HowitWorksProps = {
  title: "How It Works",
  steps: [
    {
      num: "1",
      title: "Take a free, online assessment",
      desc: "Answer a few questions about your symptoms and health history.",
    },
    {
      num: "2",
      title: "Connect with a provider",
      desc: "A licensed medical provider will determine if treatment is right for you.",
    },
    {
      num: "3",
      title: "Get treatment delivered",
      desc: "If prescribed, your treatment ships discreetly to your door, for free.",
    },
  ],
  button: {
    href: "/",
    text: "Start Comprehensive Assessment",
  },
  // image: "/longhands.svg",
};

export default function HowitWorks({
  title = defaultHowitWorksProps.title,
  steps = defaultHowitWorksProps.steps,
  button = defaultHowitWorksProps.button,
  image,
}: HowitWorksProps = defaultHowitWorksProps) {
  return (
    <div className="w-full" id="how-it-works">
      {/* ============ SECTION 2 — How it works ============ */}
      <div className="mt-20 md:mt-35">
        <div
          className="bg-[#F6EFE7] rounded-3xl px-5 md:px-10 py-7 md:py-10 flex flex-col md:flex-row items-center gap-10 md:gap-20"
        >
          {/* MOBILE: TEXT FIRST */}
          <div className="md:hidden w-full">
            <HowItWorksText title={title} steps={steps} button={button} />
          </div>

          {image && (
            <div className="relative w-full md:w-[48%]">
              <StrapiImage
                url={image.url}
                alternativeText={title || "How it works image"}
                className="w-full h-auto rounded-2xl"
              />
            </div>
          )}

          {/* DESKTOP: TEXT RIGHT */}
          <div className="hidden md:block w-[45%]">
            <HowItWorksText title={title} steps={steps} button={button} />
          </div>
        </div>
      </div>
    </div>
  );
}
