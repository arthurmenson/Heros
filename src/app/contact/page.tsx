"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { headerContainer, headerItem, fadePop } from "@/lib/motions";
import { createContact } from "@/lib/actions";

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.target);

    try {
      await createContact(formData);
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
        className="w-[840px] max-w-full mx-auto content-center"
      >
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold leading-snug"
          variants={headerItem}
        >
          {"Get in Touch"}
        </motion.h2>

        <motion.p
          className="mt-3 text-sm md:text-base text-gray-600 font-medium"
          variants={headerItem}
        >
          {"We'd love to hear from you. Reach out today!"}
        </motion.p>

        {error && (<div className="my-4 text-red-500">{error}</div>)}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6 md:mt-[64px]">
          <div className="flex gap-4">
            {/* First name input */}
            <motion.label variants={fadePop} className="flex flex-col gap-2 flex-1">
              First name
              <input
                type="text"
                name="firstname"
                required
                placeholder="Enter your first name"
                className="w-full px-4 py-3 rounded-full border bg-white border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </motion.label>
            {/* Last name input */}
            <motion.label variants={fadePop} className="flex flex-col gap-2 flex-1">
              Last name
              <input
                type="text"
                name="lastname"
                required
                placeholder="Enter your last name"
                className="w-full px-4 py-3 rounded-full border bg-white border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </motion.label>
          </div>
          {/* Email input */}
          <motion.label variants={fadePop} className="flex flex-col gap-2">
            Email address
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-full border bg-white border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </motion.label>

          {/* Message input */}
          <motion.label variants={fadePop} className="flex flex-col gap-2">
            Message
            <textarea
              placeholder="Enter your message"
              name="message"
              maxLength={5000}
              required
              className="w-full px-4 py-3 rounded-xl border bg-white border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black h-[180px]"
            ></textarea>
          </motion.label>

          {/* Button */}
          <motion.div variants={fadePop} className="mt-4 flex flex-col items-end w-full">
            <button
              type="submit"
              disabled={isLoading}
              className={`bg-black text-white text-sm font-semibold py-3 px-4 rounded-full cursor-pointer hover:bg-[#666666] transition-background duration-300 ease-in-out ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isLoading ? "Sending..." : "Send Message"}
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}
