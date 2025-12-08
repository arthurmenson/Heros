"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductsProps } from "@/types";

const defaultProps: ProductsProps = {
  mainProducts: [
    {
      title: "Lose Weight",
      subtitle: "with GLP-1s",
      media: {
        type: "video",
        url: "/medicine-shake.mp4"
      },
      button: {
        href: "https://intake.heroshealth.com/start-online-visit/sematirzintake",
        text: "Start Quiz",
        target: "_blank"
      }
    },
    {
      title: "Better Sex",
      subtitle: "Starting at $49 first month",
      media: {
        type: "image",
        url: "/medicine-break.jpg",
        alt: "Better Sex"
      },
      button: {
        href: "https://intake.heroshealth.com/start-online-visit/ed",
        text: "Start Quiz",
        target: "_blank"
      }
    }
  ],
  productCards: [
    {
      img: "/nad.avif",
      imgAlt: "NAD+",
      title: "Recharge from within",
      hover: "hover:bg-gradient-to-b hover:from-[#7da39b] hover:to-[#add2cb]",
      href: "https://intake.heroshealth.com/start-online-visit/nadinjection"
    },
    {
      img: "/sermoreline.avif",
      imgAlt: "Sermorelin",
      title: "Revitalize",
      hover: "hover:bg-[#9b7e60]",
      href: "https://intake.heroshealth.com/start-online-visit/sermorelin-intake"
    },
    {
      img: "/pt141.avif",
      imgAlt: "PT-141",
      title: "Ignite Desire",
      hover: "hover:bg-[#e6b991]",
      href: "https://intake.heroshealth.com/start-online-visit/pt"
    }
  ]
};

export default function Products({
  mainProducts = defaultProps.mainProducts,
  productCards = defaultProps.productCards
}: ProductsProps = defaultProps) {
  return (
    <>
      {mainProducts && mainProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 md:mt-20 w-full flex flex-row gap-4"
        >
          {mainProducts.map((product, index) => (
            <div key={index} className="relative flex-1 h-[260px] md:h-[440px] rounded-3xl overflow-hidden">
              {product.media.type === "video" ? (
                <video
                  src={product.media.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              ) : (
                <Image
                  src={product.media.url}
                  alt={product.media.alt || product.title}
                  fill
                  priority
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              )}

              <div className={`relative z-10 flex h-full flex-col justify-between p-6 text-black`}>
                <div className="flex flex-col items-center justify-center md:items-start md:justify-start">
                  <h2 className="text-center md:text-left text-lg md:text-3xl font-bold mb-2">
                    {product.title}
                  </h2>
                  {product.subtitle && (
                    <p className="text-center md:text-left text-xs font-normal md:text-sm ml-5">
                      {product.subtitle}
                    </p>
                  )}
                </div>

                <div className={index === 0 ? "self-end" : "self-start"}>
                  {product.button && (
                    <Link
                      href={product.button.href}
                      target={product.button.target || "_blank"}
                      className="flex items-center gap-2 bg-black text-white text-xs md:text-sm px-4 py-2 rounded-full outline hover:bg-[rgb(201,141,141)] hover:text-white transition"
                    >
                      {product.button.text} <ArrowRight className="size-3" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {productCards && productCards.length > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 grid gap-3 max-[760px]:grid-cols-1 grid-cols-3"
        >
          {productCards.map((element, index) => (
            <div
              key={index}
              className={`rounded-2xl flex items-center justify-between gap-2 bg-[#F9F9F9] p-4 md:p-6 transition ${element.hover || ""}`}
            >
              <div className="flex items-center gap-0">
                <Image
                  src={element.img}
                  alt={element.imgAlt}
                  width={100}
                  height={100}
                />
                <span className="-ml-5">{element.imgAlt}</span>
              </div>

              <div className="flex flex-col items-center justify-center gap-3">
                <div className="font-semibold">{element.title}</div>

                <Link
                  href={element.href}
                  target="_blank"
                  className="cursor-pointer py-2 px-3 md:px-6 text-xs md:text-sm font-bold rounded-full outline hover:bg-[#ca8e8e] hover:text-white flex items-center gap-2 transition"
                >
                  Get Started <ArrowRight size={14} className="block md:hidden" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </>
  );
}
