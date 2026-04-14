"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";

export interface WLV2FAQItem {
  Question: string;
  Answer: string;
}

export interface WLV2FAQProps {
  heading?: string;
  button?: ButtonLink;
  faqs?: WLV2FAQItem[];
}

export default function WLV2FAQ({ heading, button, faqs }: WLV2FAQProps) {
  const [openId, setOpenId] = useState<number | null>(0);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={styles["wlv2__faq"]}>
      <div className={styles["wlv2__faq-left"]}>
        <h2 className={styles["wlv2__faq-heading"]}>
          {heading ?? "Frequently Asked Questions"}
        </h2>
        {button && (
          <Link
            className={styles["wlv2__faq-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            {button.text}
          </Link>
        )}
      </div>

      <div className={styles["wlv2__faq-list"]}>
        {faqs?.map((item, index) => (
          <div key={index} className={styles["wlv2__faq-item-wrapper"]}>
            <div
              className={`${styles["wlv2__faq-item"]} ${
                openId === index ? styles["wlv2__faq-item--open"] : ""
              }`}
            >
              <button
                className={styles["wlv2__faq-question"]}
                onClick={() => toggleFAQ(index)}
              >
                {item.Question}
                <motion.span
                  className={styles["wlv2__faq-toggle"]}
                  animate={{ rotate: openId === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <ChevronDown size={20} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openId === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className={styles["wlv2__faq-answer"]}>
                      {item.Answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {faqs && index < faqs.length - 1 && (
              <div className={styles["wlv2__faq-divider"]} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
