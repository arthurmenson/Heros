"use client";

import Link from "next/link";
import { ButtonLink } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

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
  return (
    <section className={styles["wlv2__faq"]}>
      <motion.div variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv2__faq-left"]}>
        <motion.h2 className={styles["wlv2__faq-heading"]} variants={headerItem}>
          {heading ?? "Frequently Asked Questions"}
        </motion.h2>
        {button && (
          <Link className={styles["wlv2__faq-cta"]} href={button.href} target={button.target ?? "_blank"} rel="noopener noreferrer">
            {button.text}
          </Link>
        )}
      </motion.div>

      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv2__faq-list"]}>
        {faqs?.map((item, index) => (
          <motion.div key={index} variants={fadePop} className={styles["wlv2__faq-item-wrapper"]}>
            <div className={styles["wlv2__faq-item"]}>
              <div className={styles["wlv2__faq-question"]}>{item.Question}</div>
              <div className={styles["wlv2__faq-answer"]}>{item.Answer}</div>
            </div>
            {faqs && index < faqs.length - 1 && <div className={styles["wlv2__faq-divider"]} />}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
