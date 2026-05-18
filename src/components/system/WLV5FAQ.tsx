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
  /** Legacy single-int "which item is open on load" prop. Ignored when
   *  `defaultAllOpen` is true (the default). Kept for back-compat. */
  initialOpen?: number;
  /** When true (default), every item is expanded on initial render and
   *  users can collapse individually. Set to false to start with all
   *  items collapsed. Matches the Figma 8475:106 design intent
   *  (2026-05-18) where every FAQ ships open so visitors don't have to
   *  click to read the answers. */
  defaultAllOpen?: boolean;
}

/**
 * WLV5 FAQ accordion — Figma mobile end-of-page + desktop "Questions" section.
 *
 * White card per item, question + plus/minus toggle on the right. Each
 * item toggles independently — multi-open accordion (not exclusive
 * single-item). By default all items render expanded so visitors can
 * scan answers without clicking.
 */
export default function WLV5FAQ({
  heading = "Questions",
  items,
  defaultAllOpen = true,
}: WLV5FAQProps) {
  const [openSet, setOpenSet] = useState<Set<number>>(() => {
    if (defaultAllOpen) {
      return new Set(items.map((_, i) => i));
    }
    return new Set<number>();
  });

  const toggle = (i: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section className={styles["wlv5__faq"]}>
      <div className={styles["wlv5__faq-inner"]}>
        {heading && <h2 className={styles["wlv5__faq-heading"]}>{heading}</h2>}

        <ul className={styles["wlv5__faq-list"]}>
          {items.map((item, i) => {
            const isOpen = openSet.has(i);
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
                  onClick={() => toggle(i)}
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
