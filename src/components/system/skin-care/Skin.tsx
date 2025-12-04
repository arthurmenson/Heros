"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { MotionImage, scaleIn, slideIn } from "../weight-loss/First";

const fade: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const features = [
  {
    text: "Deep hydration",
    more: [
      "Provides long-lasting moisture with hyaluronic acid for soft, supple skin."
    ]
  },
  {
    text: "Antioxidant protection",
    more: [
      "Shields skin from environmental damage with vitamin C and E, preventing premature aging and maintaining healthy radiance."
    ]
  },
  {
    text: "Tone & texture refinement.",
    more: [
      "Smooths rough patches and evens skin tone with gentle exfoliating acids for a refined, luminous complexion."
    ]
  },
  {
    text: "Rapid recovery",
    more: [
      "Accelerates healing and renewal with peptides and growth factors, helping skin bounce back from daily stress faster."
    ]
  }
];

export default function Skin() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div
      className="
        w-full 
        mt-10 md:mt-32 
        mb-10 md:mb-28 
        space-y-16 md:space-y-28   /* reduce spacing on mobile */
      "
    >
      {/* ================= TITLE ================= */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fade}
        className="px-4"
      >
             <motion.h2
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
  className="text-3xl md:text-5xl text-center font-semibold md:font-extrabold leading-tight">
          Why you need a skin
          <br />
          care product
        </motion.h2>

              <motion.p
  variants={slideIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
 className="font-medium mt-4 md:mt-5 text-sm md:text-base text-center mb-3 text-gray-500 max-w-xl mx-auto">
          Hero{"'"}s formula gives your skin essential hydration, protection, and
          renewal—preventing aging, repairing damage, and keeping your  
          complexion healthy and glowing every day.
        </motion.p>
      </motion.div>

      {/* =======================================================
          SECTION 1 — FEATURES + IMAGE
      ======================================================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid md:grid-cols-2 gap-10 md:gap-20 items-start px-4 md:px-0"
      >
        {/* FEATURES */}
        <motion.div variants={fade} className="space-y-3 md:space-y-4 order-1 md:order-2">
          {features.map((f, i) => {
            const isActive = i === activeFeature;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setActiveFeature(i)}
                className={[
                  "w-full text-left flex gap-3 md:gap-4 border-b-2 px-2 py-3 md:px-5 md:py-4 transition-all cursor-pointer",
                  isActive
                    ? "border-black opacity-100 items-start"
                    : "border-gray-200 opacity-50 hover:opacity-80 items-center"
                ].join(" ")}
              >
                <span
                  className="
                    shrink-0 
                    mt-1 
                    w-6 h-6 md:w-10 md:h-10 
                    bg-[#FDE0C1] 
                    rounded-full 
                    flex items-center justify-center 
                    font-semibold text-xs md:text-sm
                  "
                >
                  {i + 1}
                </span>

                <div>
                  <p className="font-bold text-sm md:text-xl leading-relaxed">
                    {f.text}
                  </p>

                  {isActive && (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="font-normal text-sm md:text-xl leading-relaxed mt-3"
                    >
                      {f.more.map((n, idx) => (
                        <span key={idx}>
                          {n}
                          <br />
                        </span>
                      ))}
                    </motion.div>
                  )}
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* IMAGE */}
        <motion.div variants={fade} className="order-2 md:order-1">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
           <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
              src="/Tabpanel.svg"
              alt="tab panel"
              width={800}
              height={800}
              className="w-full h-auto rounded-2xl"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* =======================================================
          RESULTS SECTION
      ======================================================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fade}
        className="w-full px-4 md:px-0 mt-10 md:mt-20"
      >
        <div className="flex flex-col md:flex-row gap-10 md:gap-24">

          {/* TEXT */}
          <div className="flex-1 max-w-full md:max-w-[55%]">
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
              Results
            </h2>

            <p className="font-base text-sm md:text-base md:font-bold mt-4 md:mt-5 opacity-90">
              Hero{"'"}s skincare delivers visible results in just 2–4 weeks:
              your skin becomes softer, radiant and noticeably younger-looking.
              With regular use, you{"'"}ll enjoy long-lasting hydration, reduced fine
              lines and a more even skin tone.
            </p>

            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.2 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="mt-6 flex gap-4">
                <Link
                  href="https://intake.heroshealth.com/start-online-visit/ed"
                  target="_blank"
                  className="flex items-center gap-2 bg-black text-gray-100 px-5 py-3 text-xs md:text-sm rounded-full font-bold"
                >
                  Start Comprehensive Assessment
                </Link>
              </div>
            </motion.div>
          </div>

          {/* IMAGE */}
        <MotionImage
  variants={scaleIn}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.25 }}
            src="/skinresults.svg"
            alt="skinresults"
            width={550}
            height={550}
            className="
              w-[90%] mx-auto md:mx-0
              max-w-full h-auto
              md:w-[460px]
              lg:w-[520px]
              xl:w-[580px]
            "
          />
        </div>
      </motion.div>
    </div>
  );
}
