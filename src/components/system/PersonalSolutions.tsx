"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { staggerParent, headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface PersonalSolutionsProps {
  logo?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  title?: string;
  products?: Array<{
    index: number;
    title: string;
    sub: string;
    href: string;
  }>;
}

const defaultProps: PersonalSolutionsProps = {
  logo: {
    url: "/heros.svg",
    alt: "heros",
    width: 350,
    height: 100
  },
  title: "Your Personalized Solutions",
  products: [
    { index: 1, title: "Heros Max®", sub: "Sildenafil + Tadalafil", href: "/max" },
    { index: 2, title: "Triple Play®", sub: "Sildenafil + Oxytocin + L-arginine", href: "/triple" },
    { index: 3, title: "Heros Spark®", sub: "PT-141 Bremelanotide", href: "/spark" },
    { index: 4, title: "Semaglutide", sub: "Compounded GLP-1", href: "/semaglutide" },
    { index: 5, title: "Tirzepatide", sub: "Compounded GLP-1", href: "/tirzepatide" },
    { index: 6, title: "Recharge", sub: "NAD⁺", href: "/recharge" },
    { index: 7, title: "Revitalize", sub: "Sermorelin", href: "/revitalize" }
  ]
};

export default function PersonalSolutions({
  logo = defaultProps.logo,
  title = defaultProps.title,
  products = defaultProps.products
}: PersonalSolutionsProps = defaultProps) {
  return (
    <motion.div
      className="w-full md:hidden px-2"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={staggerParent}
    >
      {/* LOGO */}
      {logo && (
        <div>
          <Image
            src={logo.url}
            width={logo.width || 350}
            height={logo.height || 100}
            alt={logo.alt}
            className="m-auto"
          />
        </div>
      )}

      {/* HEADINGS */}
      {title && (
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h3
            className="mt-5 font-semibold text-2xl text-center"
            variants={headerItem}
          >
            {title}
          </motion.h3>
        </motion.div>
      )}

      {/* PRODUCT LIST */}
      {products && products.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 space-y-4"
        >
          {products.map((item) => (
          <motion.div
            key={item.index}
            variants={fadePop}
            className="bg-[#F1EDE7] rounded-2xl flex items-center justify-between p-4"
          >
            {/* LEFT — Number & Text */}
            <div className="flex items-start gap-3">
              {/* Number bubble */}
              <div className="bg-[#FDE0C1] w-10 h-10 rounded-full  flex items-center justify-center font-bold text-lg">
                {item.index}
              </div>

              {/* Title + Subtitle */}
              <div>
                <div className="font-semibold text-lg">{item.title}</div>
                <div className="text-sm font-bold opacity-90 -mt-1">{item.sub}</div>
              </div>
            </div>

            {/* RIGHT — Arrow button */}
            <Link
              href={item.href}
              className="bg-black w-12 h-8 rounded-full flex items-center justify-center"
            >
              <ArrowRight className="text-white" size={20} />
            </Link>
          </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
