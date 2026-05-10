"use client";

import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface WLV2ProcessStep {
  icon?: ImageType;
  title: string;
  description: string;
}

export interface WLV2ProcessProps {
  heading?: string;
  steps?: WLV2ProcessStep[];
  button?: ButtonLink;
  image?: ImageType;
}

export default function WLV2Process({
  heading,
  steps,
  button,
  image,
}: WLV2ProcessProps) {
  return (
    <section className={styles["wlv2__process"]}>
      <div className={styles["wlv2__process-content-container"]}>
        <motion.h2 variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv2__process-heading"]}>
          <motion.span variants={headerItem}>{heading}</motion.span>
        </motion.h2>

        <div className={styles["wlv2__process-content"]}>
          <motion.div className={styles["wlv2__process-steps"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {steps?.map((step, idx) => (
              <motion.div key={idx} variants={fadePop} className={styles["wlv2__process-step"]}>
                <div className={styles["wlv2__process-step-icon-container"]}>
                  <div className={styles["wlv2__process-step-icon-content"]}>
                    {step.icon && <StrapiImage {...step.icon} width={30} height={30} />}
                  </div>
                </div>
                <div className={styles["wlv2__process-step-content"]}>
                  <div className={styles["wlv2__process-step-title"]}>{step.title}</div>
                  <div className={styles["wlv2__process-step-description"]}>{step.description}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {button && (
          <Link
            className={styles["wlv2__process-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            {button.text}
          </Link>
        )}
      </div>

      {image && (
        <motion.div className={styles["wlv2__process-image"]} variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <StrapiImage {...image} width={600} height={810} />
        </motion.div>
      )}
    </section>
  );
}
