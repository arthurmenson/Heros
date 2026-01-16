"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Image as ImageType } from "@/types";
import { StrapiImage } from "@/components/system/StrapiImage";
import { fadePop, stagger, headerContainer, headerItem } from "@/lib/motions";
import "swiper/css";
import { Autoplay } from "swiper/modules";

export interface CustomerSaysProps {
  title?: string;
  cards?: Array<{
    img?: ImageType;
    name: string;
    text: string;
  }>;
  bottomImage?: ImageType;
}

const defaultProps: CustomerSaysProps = {
  title: "What Customer Says",
  cards: [
    {
      // img: "/customersays1.svg",
      name: "Rebecca F.",
      text: `“I was skeptical at first, but after struggling with my weight for years, this program finally worked. The support was amazing and I lost 35 pounds in 4 months!”`,
    },
    {
      // img: "/customersays2.svg",
      name: "Alyssa M.",
      text: `“After trying everything for my hair loss, I was hesitant to try again. But I'm so glad I did — I started seeing new growth in just 8 weeks. It’s given me my confidence back.”`,
    },
    {
      // img: "/customersays3.svg",
      name: "Brian R.",
      text: `“I was embarrassed to talk about my ED issues, but the online consultation made it so much easier. The treatment worked quickly and honestly saved my relationship.”`,
    },
    {
      // img: "/customersays4.svg",
      name: "Samuel W.",
      text: `“Managing diabetes was overwhelming until I found this program. The personalized approach and ongoing support helped me get my blood sugar under control for the first time in years.”`,
    },
  ],
};

export default function CustomerSays({
  title = defaultProps.title,
  cards = defaultProps.cards,
  bottomImage = defaultProps.bottomImage,
}: CustomerSaysProps = defaultProps) {
  return (
    <div className="mt-20 w-full" id="customers-says">
      {/* ---------------- HEADER ---------------- */}
      {title && (
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h4
            className="text-center font-bold text-3xl md:text-5xl"
            variants={headerItem}
          >
            {title}
          </motion.h4>
        </motion.div>
      )}

      {/* ---------------- SWIPER CAROUSEL ---------------- */}
      {cards && cards.length > 0 && (
        <motion.div
          className="mt-10 px-2"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Swiper
            loop={true}
            modules={[Autoplay]}
            autoplay={{ delay: 4000 }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              576: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {cards.map((card, i) => (
              <SwiperSlide key={i} className="py-[20px]">
                <motion.div
                  variants={fadePop}
                  className="bg-white rounded-3xl shadow-lg p-5 h-full flex flex-col"
                >
                  {/* Image */}
                  {card.img && (
                    <StrapiImage
                      url={card.img.url}
                      alternativeText={card.name}
                      className="w-full h-auto rounded-2xl"
                    />
                  )}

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
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      )}

      {/* ---------------- Desktop only bottom banner ---------------- */}
      {bottomImage && (
        <motion.div
          variants={fadePop}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="hidden md:flex mt-24"
        >
          <StrapiImage
            url={bottomImage.url}
            alternativeText={bottomImage.alternativeText}
            className="w-full h-auto"
          />
        </motion.div>
      )}
    </div>
  );
}
