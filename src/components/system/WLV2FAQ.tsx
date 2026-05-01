"use client";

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
            <div className={styles["wlv2__faq-item"]}>
              <div className={styles["wlv2__faq-question"]}>{item.Question}</div>
              <div className={styles["wlv2__faq-answer"]}>{item.Answer}</div>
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
