"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MobilePersonalSolutionsProps } from "@/types";

const fadePop: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45 }
  }
};

const staggerParent: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const defaultProps: MobilePersonalSolutionsProps = {
  logo: {
    url: "/heros.svg",
    alt: "heros",
    width: 350,
    height: 100
  },
  title: "Your Personalized Solutions",
  products: [
    { id: 1, title: "Heros Max®", sub: "Sildenafil + Tadalafil", href: "/max" },
    { id: 2, title: "Triple Play®", sub: "Sildenafil + Oxytocin + L-arginine", href: "/triple" },
    { id: 3, title: "Heros Spark®", sub: "PT-141 Bremelanotide", href: "/spark" },
    { id: 4, title: "Semaglutide", sub: "Compounded GLP-1", href: "/semaglutide" },
    { id: 5, title: "Tirzepatide", sub: "Compounded GLP-1", href: "/tirzepatide" },
    { id: 6, title: "Recharge", sub: "NAD⁺", href: "/recharge" },
    { id: 7, title: "Revitalize", sub: "Sermorelin", href: "/revitalize" }
  ]
};

export default function MobilePersonalSolutions({
  logo = defaultProps.logo,
  title = defaultProps.title,
  products = defaultProps.products
}: MobilePersonalSolutionsProps = defaultProps) {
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
        <motion.div variants={fadePop}>
          <Image
            src={logo.url}
            width={logo.width || 350}
            height={logo.height || 100}
            alt={logo.alt}
            className="m-auto"
          />
        </motion.div>
      )}

      {/* HEADINGS */}
      {title && (
        <motion.h3
          variants={fadePop}
          className="mt-5 font-semibold text-2xl text-center"
        >
          {title}
        </motion.h3>
      )}

      {/* PRODUCT LIST */}
      {products && products.length > 0 && (
        <div className="mt-8 space-y-4">
          {products.map((item) => (
          <motion.div
            key={item.id}
            variants={fadePop}
            className="bg-[#F1EDE7] rounded-2xl flex items-center justify-between p-4"
          >
            {/* LEFT — Number & Text */}
            <div className="flex items-start gap-3">
              {/* Number bubble */}
              <div className="bg-[#FDE0C1] w-10 h-10 rounded-full  flex items-center justify-center font-bold text-lg">
                {item.id}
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
        </div>
      )}
    </motion.div>
  );
}
