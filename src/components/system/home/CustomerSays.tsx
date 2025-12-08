"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { CustomerSaysProps } from "@/types";

const fadePop: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const defaultProps: CustomerSaysProps = {
  title: "What Customer Says",
  cards: [
  {
    img: "/customersays1.svg",
    name: "Rebecca F.",
    text: `“I was skeptical at first, but after struggling with my weight for years, this program finally worked. The support was amazing and I lost 35 pounds in 4 months!”`
  },
  {
    img: "/customersays2.svg",
    name: "Alyssa M.",
    text: `“After trying everything for my hair loss, I was hesitant to try again. But I'm so glad I did — I started seeing new growth in just 8 weeks. It’s given me my confidence back.”`
  },
  {
    img: "/customersays3.svg",
    name: "Brian R.",
    text: `“I was embarrassed to talk about my ED issues, but the online consultation made it so much easier. The treatment worked quickly and honestly saved my relationship.”`
  },
  {
    img: "/customersays4.svg",
    name: "Samuel W.",
    text: `“Managing diabetes was overwhelming until I found this program. The personalized approach and ongoing support helped me get my blood sugar under control for the first time in years.”`
  }
  ],
  bottomImage: {
    url: "/mybestself.svg",
    alt: "mybestself",
    width: 700,
    height: 700
  }
};

export default function CustomerSays({
  title = defaultProps.title,
  cards = defaultProps.cards,
  bottomImage = defaultProps.bottomImage
}: CustomerSaysProps = defaultProps) {
  return (
    <div className="mt-20 w-full">

      {/* ---------------- HEADER ---------------- */}
      {title && (
        <h4 className="text-center font-bold text-3xl md:text-5xl">
          {title}
        </h4>
      )}
{/* ---------------- MOBILE CAROUSEL ---------------- */}
{cards && cards.length > 0 && (
  <div className="md:hidden mt-10 px-2">
    <Carousel className="w-full">
      <CarouselContent className="-ml-3 pb-10">
        {cards.map((card, i) => (
        <CarouselItem key={i} className="pl-3 basis-[85%]">
          <motion.div
            variants={fadePop}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white rounded-3xl shadow-lg p-5 h-full flex flex-col"
          >
            {/* Image */}
            <Image
              src={card.img}
              alt={card.name}
              width={400}
              height={300}
              className="w-full h-auto rounded-2xl"
            />

            {/* CONTENT — name + quote tightly grouped */}
            <div className="mt-4">
              <p className="font-semibold text-center text-gray-500">
                {card.name}
              </p>

              <p className="mt-2 text-sm opacity-80 text-center font-bold italic text-gray-700 leading-relaxed">
                {card.text}
              </p>
            </div>

            {/* THE MAGIC → pushes the above content upward & equalizes cards */}
            <div className="flex-1"></div>
          </motion.div>
        </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  </div>
)}




      {/* ---------------- DESKTOP GRID ---------------- */}
      {cards && cards.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="hidden md:grid grid-cols-4 gap-8 mt-16 px-10"
        >
          {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className="bg-white rounded-3xl shadow-lg p-6"
          >
            <Image
              src={card.img}
              alt={card.name}
              width={400}
              height={300}
              className="w-full h-auto rounded-2xl"
            />

            <p className="mt-4 font-semibold text-center text-gray-500">{card.name}</p>

            <p className="mt-3 text-sm font-bold italic text-gray-700 text-center leading-relaxed">
              {card.text}
            </p>
          </motion.div>
          ))}
        </motion.div>
      )}

      {/* ---------------- Desktop only bottom banner ---------------- */}
      {bottomImage && (
        <div className="hidden md:flex mt-24">
          <Image
            src={bottomImage.url}
            alt={bottomImage.alt}
            width={bottomImage.width || 700}
            height={bottomImage.height || 700}
            className="w-full h-auto"
          />
        </div>
      )}
    </div>
  );
}
