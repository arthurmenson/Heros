"use client";

import { motion } from "framer-motion";
import { Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface IngredientItem {
  image?: ImageType;
  title: string;
  features: { title: string; content: string }[];
}

export interface IngredientsProps {
  title?: string;
  description?: string;
  items?: IngredientItem[];
}

const defaultProps: IngredientsProps = {
  title: "Science-Backed Ingredients <br /> for Hair Regrowth",
  description:
    "Our products are formulated with clinically proven, potent ingredients that stimulate hair growth, prevent hair loss, and restore thickness. Here are the key active components and how they work:",
  items: [
    {
      // image: "/ingredientsa.svg",
      title: "Biotin (Vitamin B7)",
      features: [
        {
          title: "Efficacy",
          content:
            'Known as the "hair vitamin," biotin boosts keratin production, strengthening hair strands and reducing breakage.',
        },
        {
          title: "Action",
          content:
            "Nourishes follicles, improves hair texture, and promotes healthy growth.",
        },
      ],
    },
    {
      // image: "/ingredientsb.svg",
      title: "Minoxidil (5% / 2%)",
      features: [
        {
          title: "Efficacy",
          content:
            "The gold standard for treating androgenetic alopecia (male/female pattern baldness). Clinically proven to extend the anagen (growth) phase.",
        },
        {
          title: "Action",
          content:
            "Widens blood vessels, enhancing nutrient delivery to follicles and encouraging new hair growth.",
        },
      ],
    },
    {
      // image: "/ingredientsc.svg",
      title: "Natural Extracts (Saw Palmetto, Ginseng, Aloe Vera)",
      features: [
        {
          title: "Efficacy",
          content:
            "Blocks DHT (the hormone responsible for hair loss) and reduces scalp inflammation.",
        },
        {
          title: "Action",
          content:
            "Saw Palmetto: Inhibits 5-alpha-reductase, preventing follicle miniaturization.\nGinseng: Improves blood circulation, revitalizing dormant follicles.\nAloe Vera: Soothes and hydrates the scalp, creating an optimal environment for growth.",
        },
      ],
    },
  ],
};

export default function Ingredients({
  title = defaultProps.title,
  description = defaultProps.description,
  items = defaultProps.items,
}: IngredientsProps = defaultProps) {
  return (
    <div className="w-full mt-20 mb-20">
      {/* ====================== HEADER ====================== */}
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center px-4"
      >
        {title && (
          <motion.h2
            className="text-3xl md:text-5xl font-extrabold leading-tight"
            dangerouslySetInnerHTML={{ __html: title }}
            variants={headerItem}
          ></motion.h2>
        )}

        {description && (
          <motion.p
            className="mt-5 text-sm md:text-base text-gray-600 max-w-2xl mx-auto"
            variants={headerItem}
          >
            {description}
          </motion.p>
        )}
      </motion.div>

      {/* ====================== CARDS ====================== */}
      {items && items.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 px-4"
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadePop}
              className="bg-[#F5F5F5] border border-gray-200 rounded-3xl p-5 md:p-6 shadow-sm"
            >
              {/* FIXED HEIGHT IMAGE */}
              {item.image && (
                <div className="w-full h-[220px] md:h-[260px] rounded-2xl overflow-hidden">
                  <StrapiImage
                    url={item.image.url}
                    alternativeText={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <h3 className="mt-4 font-bold text-lg md:text-xl">
                {item.title}
              </h3>

              {/* FEATURES */}
              {item.features && item.features.length > 0 && (
                <div className="mt-4">
                  {item.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className={featureIndex > 0 ? "mt-4" : ""}
                    >
                      <p className="text-sm font-extrabold">{feature.title}:</p>
                      <p className="text-sm font-medium text-gray-900 mt-1 leading-relaxed whitespace-pre-line">
                        {feature.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
