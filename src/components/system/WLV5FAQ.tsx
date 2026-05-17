"use client";

import { useState } from "react";
import styles from "@/app/weight-loss-v5/styles.module.scss";

interface FAQItem {
  question: string;
  answer: string;
}

export interface WLV5FAQProps {
  heading?: string;
  items: FAQItem[];
  /** Index of the item that's open on initial render (default: 0). Pass -1
   *  to start with all items collapsed. */
  initialOpen?: number;
}

/**
 * WLV5 FAQ accordion — Figma mobile end-of-page + desktop "Questions" section.
 *
 * White card per item, question + plus/minus toggle on the right; clicking
 * expands the answer in-place. Only one item open at a time (typical
 * accordion pattern). Source content lives in Strapi `block.faqs` — for
 * pre-Strapi, populated from hardcoded fixtures.
 */
export default function WLV5FAQ({
  heading = "Questions",
  items,
  initialOpen = 0,
}: WLV5FAQProps) {
  const [openIdx, setOpenIdx] = useState<number>(initialOpen);

  return (
    <section className={styles["wlv5__faq"]}>
      <div className={styles["wlv5__faq-inner"]}>
        {heading && <h2 className={styles["wlv5__faq-heading"]}>{heading}</h2>}

        <ul className={styles["wlv5__faq-list"]}>
          {items.map((item, i) => {
            const isOpen = i === openIdx;
            const panelId = `wlv5-faq-panel-${i}`;
            const buttonId = `wlv5-faq-button-${i}`;
            return (
              <li
                key={item.question}
                className={`${styles["wlv5__faq-item"]} ${
                  isOpen ? styles["wlv5__faq-item--open"] : ""
                }`}
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className={styles["wlv5__faq-question"]}
                >
                  <span className={styles["wlv5__faq-question-text"]}>
                    {item.question}
                  </span>
                  <span
                    className={styles["wlv5__faq-question-icon"]}
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={styles["wlv5__faq-answer"]}
                >
                  {item.answer}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
