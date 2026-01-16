"use client";

import { motion } from "framer-motion";
import { Image as ImageType } from "@/types";
import { headerContainer, headerItem, fadePop } from "@/lib/motions";
import { StrapiImage } from "./StrapiImage";
import { useState } from "react";
import { subscribeEmail } from "@/lib/actions";

export interface SubscribeFormProps {
  title: string;
  description: string;
  image?: ImageType;
}

export default function SubscribeForm({
  title,
  description,
  image,
}: SubscribeFormProps) {
  // Get category_slug from url: /:category_slug
  const category_slug =
    typeof window !== "undefined" ? window.location.pathname.split("/")[1] : "";

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (event) => {
    setError(null);
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.target);
    if (category_slug) {
      formData.append("categories_slugs", category_slug);
    }

    try {
      await subscribeEmail(formData);
      setIsSubscribed(true); // Set subscription state to true on success
    } catch (error) {
      console.log("Failed to submit form", error);
      setError("There was an error submitting the form. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 my-20">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="w-[600px] max-w-full sm:max-w-[50%] mx-auto content-center bg-[#f8f8f8] rounded-[2rem] lg:rounded-[4rem] border border-gray-200 shadow-sm p-6 md:p-10 md:px-[60px] text-center"
      >
        {isSubscribed ? (
          <>
            <motion.h2
              className="text-2xl md:text-4xl font-extrabold leading-snug"
              variants={headerItem}
            >
              Subscription Successful!
            </motion.h2>

            <motion.p
              className="mt-3 text-sm md:text-base text-gray-600 font-medium"
              variants={headerItem}
            >
              Thank you for subscribing. Stay tuned for updates!
            </motion.p>
          </>
        ) : (
          <>
            <motion.h2
              className="text-2xl md:text-4xl font-extrabold leading-snug"
              variants={headerItem}
            >
              {title}
            </motion.h2>

            <motion.p
              className="mt-3 text-sm md:text-base text-gray-600 font-medium"
              variants={headerItem}
            >
              {description}
            </motion.p>

            {/* Email input */}
            <motion.form variants={fadePop} onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full mt-6 px-4 py-3 rounded-full border bg-white border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
              {/* Button */}
              <motion.div variants={fadePop}>
                <button
                  className="w-full mt-4 bg-black text-white text-sm font-semibold py-3 rounded-full hover:bg-gray-800 transition-colors duration-300 disabled:opacity-50 cursor-pointer"
                  disabled={isLoading}
                >
                  Submit
                </button>
              </motion.div>
            </motion.form>
            {error && (<div className="my-4 text-red-500">{error}</div>)}
          </>
        )}
      </motion.div>
      {image && (
        <StrapiImage
          url={image.url}
          alternativeText={title}
          className="w-[600px] max-w-full sm:max-w-[50%] rounded-[2rem] lg:rounded-[4rem] object-cover"
        />
      )}
    </div>
  );
}
