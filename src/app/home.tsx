"use client";

import { useState, useEffect } from "react";
import Container from "@/components/system/Container";
import Header from "@/components/system/Header";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Products from "@/components/system/home/Products";
import WeightLoss from "@/components/system/home/WeightLoss";
import MobileOnly from "@/components/system/home/MobileOnly";
import Confidence from "@/components/system/home/Confidence";
import Cellular from "@/components/system/home/Cellular";
import Pt141 from "@/components/system/home/Pt141";
import RechargeMobile from "@/components/system/home/RechargeMobile";
import Sermoreline from "@/components/system/home/Sermoreline";
import DesktopOnly from "@/components/system/home/DesktopOnly";
import MobilePersonalSolutions from "@/components/system/home/MobilePersonalSolutions";
import OurSolution from "@/components/system/home/OurSolutions";
import CustomerSays from "@/components/system/home/CustomerSays";
import MedicalTeam from "@/components/system/home/MedicalTeam";
import HowItWorksMobile from "@/components/system/home/HowItWorksMobile";
import Footer from "@/components/system/Footer";
import { CmsMainProps } from "@/var/cms";

export default function Home_Main({ data, global }: CmsMainProps) {
  const heroLeftSolutions = "flex items-center gap-2 text-sm mb-3 font-medium";

  const phrases = [
    { text: "Shed the weight", color: "#D6A172" },
    { text: "No waiting", color: "#6260f6" },
    { text: "Boost the mood", color: "#994490" },
    { text: "Have better sex", color: "#c35e00" },
    { text: "Feel like you again", color: "#7620a8" },
  ];

  const [currentPhrase, setCurrentPhrase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(interval);
  });

  const leftSolutions = [
    "Trusted by 1 Million+ patients",
    "Doctor-led, 100% online care",
    "Free & discreet 2-4 day delivery",
  ];
  
  return (
    <div>
      <Header header={global?.data?.Header} />
      <Container>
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
                <span className="block">Personalized. Proven.</span>
              </h1>
              <span className="font-normal text-base sm:text-lg md:text-lg">
                Care that clicks. Results you can see.
              </span>
            </div>

            {/* Left solutions - appear once, stick to right */}
            <motion.ul
              className="hidden md:flex flex-col gap-1 flex-1 justify-end items-end"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {leftSolutions.map((item, index) => (
                <li key={index} className={heroLeftSolutions}>
                  <Image src="/vector.svg" alt={`vector-${index}`} width={12} height={12} />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
        <Products />
        <WeightLoss />
        <MobileOnly />
        <Confidence />
        <Cellular />
        <Pt141 />
        <RechargeMobile />
        <Sermoreline />
        <DesktopOnly />
        <MobilePersonalSolutions />
        <OurSolution />
        <CustomerSays />
        <MedicalTeam />
        <HowItWorksMobile />
        <Footer 
         showForm={false}      
         footer={global?.data?.Footer}     
         faq={global?.data?.Faqs}
         data={{ 
           title: data?.data?.FooterActionTitle || '', 
           desc: data?.data?.FooterActionDesc || '',  
          }} 
        />
      </Container>
    </div>
  );
}
