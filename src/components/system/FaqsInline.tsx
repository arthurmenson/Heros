"use client";

import { ButtonLink } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface FaqsInlineItem {
  Question: string;
  Answer: string;
}

export interface FaqsInlineProps {
  title?: string;
  faqs: FaqsInlineItem[];
  button?: ButtonLink;
}

export default function FaqsInline({ 
  title = 'Frequently <br className="md:hidden" /> Asked Questions', 
  faqs, 
  button 
}: FaqsInlineProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faqs-inline my-16 md:my-24">
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          className="text-center text-3xl md:text-4xl font-bold"
          dangerouslySetInnerHTML={{ __html: title }}
          variants={headerItem}
        ></motion.h2>
      </motion.div>

      {/* ===================== FAQ LIST ===================== */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-xl mx-auto mt-10 px-3"
      >
        {faqs.map((item, i) => {
          const isOpen = open === i;

          return (
            <motion.div
              key={i}
              variants={fadePop}
              className="w-full bg-white rounded-xl border border-gray-200 mb-3 overflow-hidden"
            >
              {/* Question Row */}
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex justify-between items-center p-4 text-left cursor-pointer"
              >
                <span className="font-semibold">{item.Question}</span>

                <motion.div 
                  className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <Plus className="w-4 h-4" />
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-5 text-sm text-gray-600 leading-relaxed">
                      {item.Answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ===================== ALL FAQ BUTTON ===================== */}
      {button && (
        <div className="flex justify-center mt-5">
          <Link
            href={button.href}
            className="px-6 py-3 bg-black text-white rounded-full text-sm font-semibold"
          >
            {button.text}
          </Link>
        </div>
      )}
    </div>
  );
}
