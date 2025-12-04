"use client";

// import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};

const slidePop: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};


const skewIn: Variants = {
  hidden: { opacity: 0, y: 40, skewY: 6, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    skewY: 0,
    scale: 1,
    transition: { duration: 0.65, ease: "easeOut" }
  }
};


const MotionImage = motion(Image);


export default function Pt141() {
  return (
    <div className="mt-10 mb-10">
      <div className="hidden md:flex items-start justify-between gap-15 px-3">
        <div className='pr-15'>
          <span className="inline-flex justify-center items-center gap-2 text-[#70978F] bg-[#70978F1A] text-xs md:text-sm p-3 rounded-md">
            <span className="inline-block bg-[#70978F] w-2 h-2 rounded-full"></span>
            Trusted longevity science
          </span>

          <motion.h2
  variants={slidePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
  className="mt-5 leading-[1.2] text-4xl md:text-6xl font-semibold"
>
            Unlock Cellular Youth. Advanced NAD+ Therapy.
          </motion.h2>

          <p className="text-normal mt-5 opacity-80">
            Clinically-proven NAD+ supplementation for longevity. Boost cellular energy and repair from within.
          </p>

          {/* Stagger Content Below */}
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.ul variants={fadePop} className="mt-5">
              {[
                "Increase cellular energy by up to 300%",
                "Enhanced DNA repair & cellular regeneration",
                "Supports healthy aging & longevity"
              ].map((text, index) => (
                <li
                  className="mb-2 opacity-90 font-bold flex items-center gap-2"
                  key={index}
                >
                  <span className="text-white bg-[#70978F] w-4 h-4 text-xs inline-flex item-center justify-center rounded-full">
                    ✓
                  </span>
                  <span style={{ opacity: 0.8 }}>{text}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              <Link
                className="flex items-center gap-2 bg-[#70978F] font-bold text-white text-xs md:text-sm px-4 py-2 rounded-full hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                target="_blank"
                href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
              >
                Start Longevity Assessment
              </Link>

              <Link
                className="
                  flex items-center gap-2 text-black text-xs md:text-sm px-0.5 py-0.5 rounded-full 
                  transition-transform duration-200 hover:-translate-y-0.5
                  bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]
                "
                target="_blank"
                href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
              >
                <span className="bg-white rounded-full px-4 py-2 flex items-center gap-2">
                  <span className="opacity-80">Learn About NAD+</span>
                </span>
              </Link>
            </motion.div>

            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <Image src="/star.svg" alt="star" width={70} height={70} />
                <span className="opacity-80">4.9/5 from 8,500+ users</span>
              </span>

              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
                <span className="opacity-80">127 people started NAD+ today</span>
              </span>
            </motion.div>

            <motion.div variants={{
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }
}} className="text-sm opacity-60 mt-2">
              *Individual results may vary. Consult healthcare provider. Research-backed formulation.
            </motion.div>
          </motion.div>
        </div>

<MotionImage
  src="/runningmandesktop.svg"
  alt="runningman"
  width={550}
  height={550}
  variants={skewIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
           className="
    w-[550px]            /* default */
    max-w-full
    h-auto

    xl:w-[480px]         /* screens < 1280px */
    lg:w-[420px]         /* screens < 1024px */
    md:w-[360px]         /* screens < 768px */
    sm:w-[300px]         /* screens < 640px */
  " 
        />
      </div>
    </div>
  );
}
