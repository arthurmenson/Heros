"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import styles from "./styles.module.scss";
import Link from "next/link";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "How do GLP-1 medications work?",
    answer:
      "They mimic natural hormones that regulate appetite and blood sugar, helping you eat less and feel fuller longer.",
  },
  {
    id: 2,
    question: "Do I need insurance?",
    answer:
      "No, you don't need insurance to use Heros. We offer flexible pricing options and can work with or without insurance coverage. Our clinicians will help you find the most cost-effective option for your situation.",
  },
  {
    id: 3,
    question: "How long does it take to get started?",
    answer:
      "Most patients can get started within 5-7 business days. After completing your assessment and passing our medical review, your medication will be shipped directly to your door. Our clinicians prioritize quick turnarounds so you can begin your treatment as soon as possible.",
  },
  {
    id: 4,
    question: "Is this safe?",
    answer:
      "Yes, GLP-1 medications are FDA-approved and have been safely used for diabetes treatment for years. At Heros, all medications are prescribed by licensed clinicians who review your medical history and monitor your progress throughout treatment.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={styles["wlv2__faq"]}>
      <div className={styles["wlv2__faq-left"]}>
        <h2 className={styles["wlv2__faq-heading"]}>
          Frequently Asked Questions
        </h2>
        <Link
          className={styles["wlv2__faq-cta"]}
          href="https://patient.heroshealth.com/intake/wm-v2vmuo"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Your Weight Loss Journey Today
        </Link>
      </div>

      <div className={styles["wlv2__faq-list"]}>
        {faqItems.map((item, index) => (
          <div key={item.id} className={styles["wlv2__faq-item-wrapper"]}>
            <div
              className={`${styles["wlv2__faq-item"]} ${
                openId === item.id ? styles["wlv2__faq-item--open"] : ""
              }`}
            >
              <button
                className={styles["wlv2__faq-question"]}
                onClick={() => toggleFAQ(item.id)}
              >
                {item.question}
                <motion.span
                  className={styles["wlv2__faq-toggle"]}
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <ChevronDown size={20} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className={styles["wlv2__faq-answer"]}>{item.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {index < faqItems.length - 1 && (
              <div className={styles["wlv2__faq-divider"]} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
