"use client";

import React from "react";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface WLV4Image {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface WLV4Step {
  id: number;
  pretitle?: string;
  title?: string;
  description?: string;
  image?: WLV4Image;
  icon?: WLV4Image;
}

export interface WLV4Feature {
  id: number;
  title?: string;
  description?: string | null;
  image?: WLV4Image;
}

export interface WLV4HowItWorksProps {
  pretitle?: string;
  title?: string;
  description?: string;
  steps?: WLV4Step[];
  features?: WLV4Feature[];
}

export default function WLV4HowItWorks({
  pretitle,
  title,
  description,
  steps = [],
  features = [],
}: WLV4HowItWorksProps) {
  return (
    <section className={styles["wlv4__howitworks"]}>
      <div className={styles["wlv4__howitworks-inner"]}>
        <motion.div variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__howitworks-header"]}>
          {pretitle && <motion.div variants={headerItem} className={styles["wlv4__howitworks-pretitle"]}>{pretitle}</motion.div>}

          {title && <motion.h2 variants={headerItem} className={styles["wlv4__howitworks-title"]} dangerouslySetInnerHTML={{ __html: title }} />}

          {description && <motion.p variants={headerItem} className={styles["wlv4__howitworks-description"]}>{description}</motion.p>}
        </motion.div>

        <div className={styles["wlv4__howitworks-steps"]}>
          {steps.map((s, i) => (
            <motion.div key={s.id} variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.12 }} className={styles["wlv4__howitworks-step"]}>
              <div className={styles["wlv4__howitworks-step-left"]}>
                {s.pretitle && <div className={styles["wlv4__howitworks-step-number"]}>{s.pretitle}</div>}

                {s.icon?.url && (
                  <div className={styles["wlv4__howitworks-step-icon"]}>
                    <img src={s.icon.url} alt={s.icon.alternativeText || s.title} />
                  </div>
                )}

                {s.title && <h3 className={styles["wlv4__howitworks-step-title"]}>{s.title}</h3>}

                <div className={styles["wlv4__howitworks-step-line"]} />

                {s.description && <p className={styles["wlv4__howitworks-step-desc"]}>{s.description}</p>}
              </div>

              <div className={styles["wlv4__howitworks-step-right"]}>
                <div className={styles["wlv4__howitworks-step-image-wrap"]}>
                  {s.image?.url && (
                    <img src={s.image.url} alt={s.image.alternativeText || s.title} className={styles["wlv4__howitworks-step-image"]} />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {features.length > 0 && (
          <motion.div className={styles["wlv4__howitworks-features-wrap"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <ul className={styles["wlv4__howitworks-features"]}>
              {features.map((f) => (
                <motion.li key={f.id} variants={fadePop} className={styles["wlv4__howitworks-features-item"]}>
                  {f.image?.url && (
                    <div className={styles["wlv4__howitworks-feature-icon"]}>
                      <img src={f.image.url} alt={f.title} />
                    </div>
                  )}
                  <span className={styles["wlv4__howitworks-feature-title"]}>{f.title}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}
