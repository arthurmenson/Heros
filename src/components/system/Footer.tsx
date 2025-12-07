"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { BASE_URL } from "@/var/cms";
import { FooterProps, FooterFormData, FAQItem, SocialMediaItem } from "@/types";

const slideIn: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

/* ----------------------------------------------------------
   FAQ DATA
----------------------------------------------------------- */

/* ----------------------------------------------------------
   ANIMATIONS
----------------------------------------------------------- */
const fade = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

function Socias({ media }: { media: SocialMediaItem[] }) {
  return (
    <div className="mt-3 flex items-center gap-2 flex-wrap">
      {media.map((m, k: number) => (
        <Link
          href={m.Href || ""}
          target={"_blank"}
          key={k}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#202020]"
        >
          <img
            width={10}
            height={10}
            alt={m.Icon.name}
            src={BASE_URL + m.Icon.url}
            className="w-5 h-5"
          />
        </Link>
      ))}
    </div>
  );
}

export default function Footer({
  showForm = false,
  data,
  footer,
  faq,
}: {
  showForm?: boolean;
  data: FooterFormData;
  footer: FooterProps;
  faq: FAQItem[];
}) {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = faq;

  return (
    <div className="w-full mt-20 mb-10">
      {/* ===================== HEADER ===================== */}
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fade}
        className="text-center text-3xl md:text-4xl font-bold"
      >
        Frequently <br className="md:hidden" /> Asked Questions
      </motion.h2>

      {/* ===================== FAQ LIST ===================== */}
      <motion.div
        variants={slideIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="w-full max-w-xl mx-auto mt-10 px-3"
      >
        {faqs.map((item, i) => {
          const isOpen = open === i;

          return (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fade}
              className="w-full bg-white rounded-xl border border-gray-200 mb-3 overflow-hidden"
            >
              {/* Question Row */}
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex justify-between items-center p-4 text-left"
              >
                <span className="font-semibold">{item.Question}</span>

                <motion.div
                  animate={{ rotate: isOpen ? 135 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300"
                >
                  <Plus className="w-4 h-4" />
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                      transition: { duration: 0.35 },
                    }}
                    exit={{
                      opacity: 0,
                      height: 0,
                      transition: { duration: 0.25 },
                    }}
                    className="px-4 pb-5 text-sm text-gray-600 leading-relaxed"
                  >
                    {item.Answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ===================== ALL FAQ BUTTON ===================== */}
      <motion.div
        variants={slideIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="flex justify-center mt-5"
      >
        <Link
          href="/all-faqs"
          className="px-6 py-3 bg-black text-white rounded-full text-sm font-semibold"
        >
          All FAQs
        </Link>
      </motion.div>

      {showForm && (
        <motion.div
          variants={slideIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="w-full max-w-xl mx-auto mt-10 bg-[#f8f8f8] rounded-3xl border border-gray-200 shadow-sm p-6 md:p-10 text-center"
        >
          <h2 className="text-2xl md:text-4xl font-extrabold leading-snug">
            {data.title}
          </h2>

          <p className="mt-3 text-sm md:text-base text-gray-600 font-medium">
            {data.desc}
          </p>

          {/* Email input */}
          <input
            type="email"
            placeholder="Email"
            className="w-full mt-6 px-4 py-3 rounded-full border bg-white border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />

          {/* Button */}
          <button className="w-full mt-4 bg-black text-white text-sm font-semibold py-3 rounded-full">
            Send a Request
          </button>
        </motion.div>
      )}

      {/* ===================== FOOTER GRID ===================== */}
      <div className="mt-14 bg-black text-white rounded-3xl px-6 py-14">
        {/* MOBILE STACK */}
        <motion.div
          variants={slideIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="md:hidden space-y-10"
        >
          <FooterMobileColumns footer={footer} />
        </motion.div>

        {/* DESKTOP GRID */}
        <motion.div
          variants={slideIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="hidden md:grid grid-cols-4 gap-10"
        >
          <FooterDesktopColumns footer={footer} />
        </motion.div>

        {/* SOCIALS */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-gray-400 text-xs mt-4  md:hidden">
            © 2025 Heros. All rights reserved.
          </p>
          <Image
            src="/certificate.svg"
            className="mx-auto"
            width={70}
            height={70}
            alt="certified"
          />
        </div>

        {/* BOTTOM TEXT IMG */}
        <div className="opacity-40">
          <Image
            src="/herostext.avif"
            width={500}
            height={300}
            alt="herostext"
            className="w-[50%] h-auto mx-auto"
          />
        </div>
      </div>

      <p className="mb-10 text-center items-center justify-center text-gray-500 font-medium hidden md:flex text-sm mt-7">
        © 2025 Heros. All rights reserved.
      </p>
    </div>
  );
}

/* ----------------------------------------------------------
   MOBILE FOOTER
----------------------------------------------------------- */
function FooterMobileColumns({ footer }: { footer: FooterProps }) {
  const ContactSection = footer.Links.find((t) => t.title === "Contacts");
  return (
    <>
      {footer.Links.filter((t) => t.title !== "Contacts").map(
        (section, index) => (
          <div key={index}>
            <h4 className="mb-3 text-gray-300 opacity-65 font-bold">
              {section.title}
            </h4>
            <ul className="space-y-1 text-sm ">
              {section.items.map((i, k) => (
                <li key={k}>
                  <Link href={i.href || ""} target={"_blank"}>
                    {i.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      <div>
        <h4 className="text-gray-300 opacity-65 font-bold">Contacts</h4>
        <ul className="space-y-1 text-sm mt-4">
          {ContactSection &&
            ContactSection.items.map((i, k) => (
              <li key={k}>
                <Link href={i.href || ""} target={"_blank"}>
                  {i.text}
                </Link>
              </li>
            ))}
        </ul>
        <Socias media={footer.Medias} />
      </div>
    </>
  );
}

/* ----------------------------------------------------------
   DESKTOP FOOTER
----------------------------------------------------------- */
function FooterDesktopColumns({ footer }: { footer: FooterProps }) {
  const ContactSection = footer.Links.find((t) => t.title === "Contacts");
  return (
    <>
      {footer.Links.filter((t) => t.title !== "Contacts").map(
        (section, index) => (
          <div key={index}>
            <h4 className="mb-3 text-gray-300 opacity-65 font-bold">
              {section.title}
            </h4>
            <ul className="space-y-1 text-sm ">
              {section.items.map((i, k) => (
                <li key={k}>
                  <Link href={i.href || ""} target={"_blank"}>
                    {i.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      <div>
        <h4 className="text-gray-300 opacity-65 font-bold">Contacts</h4>
        <ul className="space-y-1 text-sm mt-4">
          {ContactSection &&
            ContactSection.items.map((i, k) => (
              <li key={k}>
                <Link href={i.href || ""} target={"_blank"}>
                  {i.text}
                </Link>
              </li>
            ))}
        </ul>
        <Socias media={footer.Medias} />
      </div>
    </>
  );
}
