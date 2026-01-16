"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Phrase {
  text: string;
  color: string;
}

export interface HeroAnimatedPhrasesProps {
  phrases?: Phrase[];
  leftSolutions?: {content: string}[];
  personalizedText?: string;
  subtitleText?: string;
}

const defaultPhrases: Phrase[] = [
  { text: "Shed the weight", color: "#D6A172" },
  { text: "No waiting", color: "#6260f6" },
  { text: "Boost the mood", color: "#994490" },
  { text: "Have better sex", color: "#c35e00" },
  { text: "Feel like you again", color: "#7620a8" },
];

const defaultLeftSolutions: {content: string}[] = [
  {content: "Trusted by 1 Million+ patients"},
  {content: "Doctor-led, 100% online care"},
  {content: "Free & discreet 2-4 day delivery"},
];

export default function HeroAnimatedPhrases({ 
  phrases = defaultPhrases,
  leftSolutions = defaultLeftSolutions,
  personalizedText = "Personalized. Proven.",
  subtitleText = "Care that clicks. Results you can see."
}: HeroAnimatedPhrasesProps) {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const heroLeftSolutions = "flex items-center gap-2 text-sm font-medium";

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [phrases.length]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mt-7 md:mt-18 gap-8 w-full">
        
        {/* Heading */}
        <div className="flex-1">
          <h1 className="font-semibold text-4xl sm:text-5xl md:text-6xl leading-[1.2] mb-5">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentPhrase}
                style={{ color: phrases[currentPhrase].color }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8 }}
                className="block"
              >
                {phrases[currentPhrase].text}
              </motion.span>
            </AnimatePresence>
            <span className="block">{personalizedText}</span>
          </h1>
          <span className="font-normal text-base sm:text-lg md:text-lg">
            {subtitleText}
          </span>
        </div>

        {/* Left solutions - appear once, stick to right */}
        <motion.div
          className="hidden md:flex flex-1 justify-end items-end"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ul className="flex flex-col gap-4">
            {leftSolutions.map((item, index) => (
              <li key={index} className={heroLeftSolutions}>
                <Image src="/checkmark-seal.svg" alt={`vector-${index}`} width={18} height={18} />
                {item.content}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}
