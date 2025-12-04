"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadePop = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 }
};

const MotionImage = motion(Image);

export default function WeightLoss() {
  return (
    <div className="mt-10 mb-10">

      {/* MOBILE */}
      <div className="flex flex-col md:hidden w-full">

       <MotionImage
          variants={fadePop}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          src="/girlmobile.avif"
          alt="girlmobile"
          width={500}
          height={500}
          className="w-full h-auto"
        />

        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full"
        >
          {/* Extra Section */}
          <motion.div
            variants={fadePop}
            className="flex gap-4 items-center w-full mt-3 bg-[#F9F9F9] p-3 rounded-lg"
          >
            <Image src="/guardcheck.svg" alt="guardcheck" width={25} height={25} />
            <div>
              <div className="font-bold">Check your insurance - free</div>
              <div className="text-xs">See if GLP-1 medication may be covered</div>
            </div>
          </motion.div>

          {/* Buttons block */}
          <motion.div variants={fadePop} className="mt-5 flex flex-col gap-3 w-full">
            <Link
              className="flex w-full justify-center items-center gap-2 bg-black text-white text-sm px-4 py-3 rounded-full outline hover:bg-[#e6b591] transition duration-200"
              target="_blank"
              href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
            >
              Start your GLP-1 Assessment
              <ArrowRight className="size-4" />
            </Link>

            <Link
              className="
                flex w-full justify-center items-center text-black text-sm px-0.5 py-0.5 rounded-full 
                transition duration-200
                bg-linear-to-b from-[#FDD4A3] via-[#FBA69E] via-[#FB6FEC] via-[#84A9FA] via-[#90DCF7] to-[#C7E9AB]
              "
              target="_blank"
              href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
            >
              <span className="bg-white w-full text-center rounded-full py-3 flex items-center justify-center gap-2">
                Check Eligibility
              </span>
            </Link>
          </motion.div>

          {/* Social Proof */}
          <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-3">
            <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
              <Image src="/star.svg" alt="star" width={70} height={70} />
              <span className="opacity-80">4.8/5 from 512,000+ users</span>
            </span>

            <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
              <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
              <span className="opacity-80">289 people started treatment today</span>
            </span>
          </motion.div>

          <motion.div variants={{
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }
}} className="text-sm opacity-40 mt-2">
            *Individual results may vary. Consult healthcare provider.
          </motion.div>
        </motion.div>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:flex items-start justify-between">
        <div>
          <span className="inline-flex justify-center items-center gap-2 text-[#E6B591] bg-[#E6B5911A] text-sm font-medium p-3 rounded-md">
            <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
            Medical-Grade Weight Loss solutions
          </span>

          <h2 className="mt-5 leading-[1.2] text-6xl font-semibold">
            Clinically Proven GLP-1 Weight Loss
          </h2>

          <p className="text-normal font-medium mt-5">
            Personalized prescription treatments for weight loss—delivered by board-certified physicians.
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
                "Visible results in 2-4 weeks",
                "Lose up to 15% body weight with physician-guided GLP-1 therapy",
                "90-day money-back guarantee"
              ].map((text, index) => (
                <li
                  className="mb-2 opacity-90 flex items-center font-medium gap-2"
                  key={index}
                >
                  <span className="text-white bg-[#E6B591] w-4 h-4 text-xs inline-flex item-center justify-center rounded-full">
                    ✓
                  </span>
                  {text}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              <Link
                className="flex items-center gap-2 bg-black text-white text-xs md:text-sm px-4 py-2 rounded-full outline hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200"
                target="_blank"
                href="https://intake.heroshealth.com/start-online-visit/sematirzintake"
              >
                Start your GLP-1 Assessment
                <ArrowRight className="size-3" />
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
                  Check Eligibility
                </span>
              </Link>
            </motion.div>

            <motion.div variants={fadePop} className="flex flex-wrap gap-3 mt-5">
              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <Image src="/star.svg" alt="star" width={70} height={70} />
                <span className="opacity-80">4.8/5 from 512,000+ users</span>
              </span>

              <span className="inline-flex justify-center items-center gap-2 text-sm rounded-md">
                <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
                <span className="opacity-80">289 people started treatment today</span>
              </span>
            </motion.div>

            <motion.div variants={{
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: { opacity: 0.5, y: 0, scale: 1 }
}} className="text-sm opacity-60 mt-2">
              *Individual results may vary. Consult healthcare provider.
            </motion.div>
          </motion.div>
        </div>
<MotionImage
  variants={fadePop}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.2 }}
  src="/girldesktop.avif"
  alt="girldesktop"
  width={550}
  height={550}
  className="w-full max-w-[550px] h-auto md:w-[450px] lg:w-[550px]"
  sizes="(max-width: 768px) 90vw,
         (max-width: 1024px) 50vw,
         550px"
/>

      </div>
    </div>
  );
}
