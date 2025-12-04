"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};

const stagger: Variants = {
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1
    }
  }
};

const items = [
  {
    img: "/ingredientsa.svg",
    title: "Biotin (Vitamin B7)",
    efficacy:
      "Known as the “hair vitamin,” biotin boosts keratin production, strengthening hair strands and reducing breakage.",
    action:
      "Nourishes follicles, improves hair texture, and promotes healthy growth."
  },
  {
    img: "/ingredientsb.svg",
    title: "Minoxidil (5% / 2%)",
    efficacy:
      "The gold standard for treating androgenetic alopecia (male/female pattern baldness). Clinically proven to extend the anagen (growth) phase.",
    action:
      "Widens blood vessels, enhancing nutrient delivery to follicles and encouraging new hair growth."
  },
  {
    img: "/ingredientsc.svg",
    title: "Natural Extracts (Saw Palmetto, Ginseng, Aloe Vera)",
    efficacy:
      "Blocks DHT (the hormone responsible for hair loss) and reduces scalp inflammation.",
    action:
      "Saw Palmetto: Inhibits 5–alpha–reductase, preventing follicle miniaturization.\nGinseng: Improves blood circulation, revitalizing dormant follicles.\nAloe Vera: Soothes and hydrates the scalp, creating an optimal environment for growth."
  }
];

export default function Ingredients() {
  return (
    <div className="w-full mt-20 mb-20">
      
      {/* ====================== HEADER ====================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={fade}
        className="text-center px-4"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Science-Backed Ingredients<br /> for Hair Regrowth
        </h2>

        <p className="mt-5 text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
          Our products are formulated with clinically proven, potent ingredients that 
          stimulate hair growth, prevent hair loss, and restore thickness. Here are the 
          key active components and how they work:
        </p>
      </motion.div>

      {/* ====================== CARDS ====================== */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 px-4"
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            variants={fade}
            className="
              bg-[#F5F5F5] 
              border border-gray-200 
              rounded-3xl 
              p-5 md:p-6 
              shadow-sm
            "
          >
            {/* FIXED HEIGHT IMAGE */}
            <div className="w-full h-[220px] md:h-[260px] rounded-2xl overflow-hidden">
              <Image
                src={item.img}
                alt={item.title}
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="mt-4 font-bold text-lg md:text-xl">{item.title}</h3>

            {/* LABEL */}
            <p className="mt-4 text-sm font-extrabold">Efficacy:</p>
            <p className="text-sm font-medium text-gray-900 mt-1 leading-relaxed">{item.efficacy}</p>

            {/* LABEL */}
            <p className="mt-4 text-sm font-extrabold">Action:</p>
            <p className="text-sm font-medium text-gray-900 mt-1 leading-relaxed whitespace-pre-line">
              {item.action}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
