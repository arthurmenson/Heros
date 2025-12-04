"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel";

/* ---------------------- ANIMATIONS ---------------------- */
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

/* ---------------------- DOCTOR DATA ---------------------- */
const doctors = [
  {
    img: "/teams1.svg",
    name: "Dr. Jason Menson, M.D.",
    title: "Chief Medical Innovation Officer",
    desc: `Longevity medicine, regenerative medicine, NAD therapy, stem cell therapy, functional medicine, and anti-aging.`
  },
  {
    img: "/teams3.svg",
    name: "Dr. Halland Chen, M.D.",
    title: "Chief Medical Innovation Officer",
    desc: `Longevity medicine, regenerative medicine, NAD therapy, stem cell therapy, functional medicine, and anti-aging.`
  },  
  {
    img: "/teams2.svg",
    name: "Dr. Halland Chen, M.D.",
    title: "Chief Medical Innovation Officer",
    desc: `Longevity medicine, regenerative medicine, NAD therapy, stem cell therapy, functional medicine, and anti-aging.`
  }
];

export default function MedicalTeam() {
  return (
    <div className="mt-30 w-full">

      {/* ---------------- HEADER ---------------- */}
      <h4 className="text-center font-bold text-3xl md:text-5xl">
        Meet Your Medical Team
      </h4>

      <p className="text-center mt-3 text-gray-500 font-medium text-sm md:text-base">
        Board-certified doctors with 15+ years of experience
      </p>

      {/* ========================================================
            MOBILE CAROUSEL
      ========================================================= */}
      <div className="md:hidden mt-10 px-2">
        <Carousel className="w-full">
          <CarouselContent className="-ml-3">
            {doctors.map((doc, i) => (
              <CarouselItem key={i} className="pl-3 basis-[85%]">
                <div
                  // variants={fadePop}
                  // initial="hidden"
                  // whileInView="show"
                  // viewport={{ once: true, amount: 0.2 }}
                  className="rounded-3xl bg-[#F6F6F6] p-5 h-full flex flex-col"
                >
                  {/* IMAGE */}
                  <Image
                    src={doc.img}
                    alt={doc.name}
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-2xl"
                  />

                  {/* CONTENT */}
                  <div className="mt-4">
                    <p className="text-center font-bold text-gray-900">
                      {doc.name}
                    </p>

                    <p className="text-center mt-1 text-xs font-semibold text-gray-600">
                      {doc.title}
                    </p>

                    <p className="mt-3 text-sm text-gray-700 opacity-80 leading-relaxed text-center">
                      {doc.desc}
                    </p>
                  </div>

           <div className="mt-8 flex  md:flex-row items-center justify-center gap-2 px-4">
            <Image
              src="/medicalbadge1.svg"
              alt="badge1"
              width={250}
              height={200}
              className="w-7 h-7 md:w-10 md:h-10"
            />
            <Image
              src="/medicalbadge2.svg"
              alt="badge2"
              width={250}
              height={200}
              className="w-10 h-7 md:w-10 md:h-10"
            />
            </div> 

                  <div className="flex-1"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* ========================================================
            DESKTOP GRID
      ========================================================= */}
      <div
        // variants={stagger}
        // initial="hidden"
        // whileInView="show"
        // viewport={{ once: true, amount: 0.2 }}
        className="hidden md:grid grid-cols-3 gap-8 mt-10 px-10"
      >
        {doctors.map((doc, i) => (
          <motion.div
            key={i}
            variants={fadePop}
            className="rounded-3xl bg-[#F6F6F6] p-6 flex flex-col"
          >
            <Image
              src={doc.img}
              alt={doc.name}
              width={500}
              height={400}
              className="w-full h-auto rounded-2xl"
            />

            <p className="mt-5 font-semibold text-lg text-center text-gray-900">
              {doc.name}
            </p>

            <p className="mt-1 text-center text-sm font-semibold text-gray-500">
              {doc.title}
            </p>

            <p className="mt-3 font-medium text-sm text-gray-700 opacity-80 text-center leading-relaxed">
              {doc.desc}
            </p>

           <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-2 px-4">
            <Image
              src="/medicalbadge1.svg"
              alt="badge1"
              width={250}
              height={200}
              className="w-7 h-7 md:w-10 md:h-10"
            />
            <Image
              src="/medicalbadge2.svg"
              alt="badge2"
              width={250}
              height={200}
              className="w-10 h-7 md:w-10 md:h-10"
            />
            </div>           

            <div className="flex-1"></div>
          </motion.div>
        ))}
      </div>


      {/* ========================================================
          SPONSORS (AFTER EVERYTHING)
      ========================================================= */}
      <div className="mt-20 flex flex-wrap items-center justify-center gap-6 px-4">
        {[1, 2, 3, 4, 5].map((num) => (
          <Image
            key={num}
            src={`/medicalsponsors${num}.svg`}
            alt={`sponsor-${num}`}
            width={170}
            height={170}
            className="w-15 md:w-20 h-auto opacity-90"
          />
        ))}
      </div>
    </div>
  );
}
