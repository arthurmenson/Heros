"use client";

import { motion } from "framer-motion";
import { StrapiImage } from "./StrapiImage";
import type { Image } from "@/types";
import { fadePop, stagger, headerContainer, headerItem } from "@/lib/motions";

export interface CustomerReview {
  name: string;
  result: string;
  beforeImage: Image;
  afterImage: Image;
  testimonial: string;
}

export interface CustomerReviewsProps {
  title?: string;
  reviews?: CustomerReview[];
  disclaimer?: string;
}

const defaultReviews: CustomerReview[] = [
  {
    name: "Eric Hall, 42",
    result: "Clearer skin in 6 weeks",
    beforeImage: {
      url: "/skincustomer1before.avif",
      alternativeText: "before",
    },
    afterImage: {
      url: "/skincustomer1after.avif",
      alternativeText: "after",
    },
    testimonial: '"My skin has never looked better - the dark spots are fading!',
  },
  {
    name: "Eric Hall, 42",
    result: "Acne cleared in 3 months",
    beforeImage: {
      url: "/skincustomer2before.avif",
      alternativeText: "before",
    },
    afterImage: {
      url: "/skincustomer2after.avif",
      alternativeText: "after",
    },
    testimonial: '"Hero\'s retinol serum transformed my skin texture completely!',
  },
  {
    name: "Eric Hall, 42",
    result: "Dark spots gone in 2 months",
    beforeImage: {
      url: "/skincustomer3before.avif",
      alternativeText: "before",
    },
    afterImage: {
      url: "/skincustomer3after.avif",
      alternativeText: "after",
    },
    testimonial: '"The vitamin C serum gave me the glow I\'ve always wanted!',
  },
];

export default function CustomerReviews(props: CustomerReviewsProps = {}) {
  const {
    title = "Real Customer Reviews",
    reviews = defaultReviews,
    disclaimer = "Images are illustrative only and not of actual patients. Results vary by individual.",
  } = props;

  return (
    <div className="w-full my-20">
      <div className="w-full">
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-3xl md:text-5xl font-extrabold text-center leading-tight"
            variants={headerItem}
          >
            {title}
          </motion.h2>
        </motion.div>

        {/* RESULTS GRID */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-15 grid grid-cols-1 md:grid-cols-3 gap-8 px-4"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={fadePop}
              className="bg-[#F7F7F7] border border-gray-100 rounded-2xl p-4 md:p-8 shadow-sm flex flex-col gap-4"
            >
              <div className="text-sm font-semibold text-center">
                {review.name}
              </div>
              <div className="mx-auto bg-[#F1EDE7] rounded-full px-5 py-2 font-medium text-xs">
                {review.result}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <StrapiImage
                  url={review.beforeImage.url}
                  alternativeText={review.beforeImage.alternativeText}
                  className="w-full h-full rounded-xl object-cover"
                />
                <StrapiImage
                  url={review.afterImage.url}
                  alternativeText={review.afterImage.alternativeText}
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
              <div className="mt-2">{review.testimonial}</div>
              <div className="text-xs md:text-sm text-gray-400 italic">
                {disclaimer}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
