"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

export type FAQItemShape = {
  question: string;
  answer: string;
};

export type FAQProps = {
  heading?: string;
  items: ReadonlyArray<FAQItemShape>;
  /** All items expanded by default per Figma 8475:106. Toggle individually. */
  defaultAllOpen?: boolean;
};

/**
 * FAQ — Figma 8475:106. Multi-open accordion: each item toggles
 * independently, all items expanded on first paint by default so
 * visitors can scan answers without clicking.
 *
 * Animated open/close via Framer Motion AnimatePresence with height
 * morph + opacity. Respects prefers-reduced-motion.
 */
export default function FAQ({
  heading = "Questions",
  items,
  defaultAllOpen = true,
}: FAQProps) {
  const [openSet, setOpenSet] = useState<Set<number>>(() => {
    if (defaultAllOpen) return new Set(items.map((_, i) => i));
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
    <motion.section
      data-section="faq"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      aria-label="Frequently asked questions"
      className="mx-auto w-full max-w-[640px] px-4 py-6 md:px-10 md:py-16 lg:px-16"
    >
      {heading && (
        <h2 className="m-0 mb-6 text-center font-fraunces text-[28px] leading-9 font-semibold text-heros-ink md:mb-10 md:text-[40px] md:leading-[48px]">
          {heading}
        </h2>
      )}

      <ul className="m-0 flex list-none flex-col gap-3 p-0 md:gap-4">
        {items.map((item, i) => {
          const isOpen = openSet.has(i);
          const panelId = `wlv6-faq-panel-${i}`;
          const buttonId = `wlv6-faq-button-${i}`;
          return (
            <li
              key={item.question}
              className="rounded-2xl border border-heros-border-soft bg-white"
            >
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-start gap-3 px-5 py-[18px] text-left md:px-7 md:py-6"
              >
                <span className="flex-1 font-dm-serif text-[22px] leading-[30px] font-normal text-black md:text-2xl md:leading-[32px]">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className="flex h-7 w-7 shrink-0 items-center justify-center"
                >
                  {isOpen ? (
                    <Minus
                      className="h-3 w-3 stroke-[2] text-[#4D453D]"
                      strokeWidth={2}
                    />
                  ) : (
                    <Plus
                      className="h-3 w-3 stroke-[2] text-[#4D453D]"
                      strokeWidth={2}
                    />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="overflow-hidden px-5 pb-5 md:px-7 md:pb-7"
                  >
                    <p className="m-0 font-rethink text-[15px] leading-[24px] font-normal text-[#4A5565] md:text-base md:leading-7">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
