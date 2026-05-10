"use client";

import { StrapiImage } from "./StrapiImage";
import { Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface WLV2ComparisonRow {
  feature: string;
  heros: boolean;
  others: boolean;
}

export interface WLV2ComparisonProps {
  heading?: string;
  herosLogo?: ImageType;
  othersLabel?: string;
  rows?: WLV2ComparisonRow[];
  checkIcon?: ImageType;
  xIcon?: ImageType;
}

export default function WLV2Comparison({
  heading,
  herosLogo,
  othersLabel,
  rows
}: WLV2ComparisonProps) {
  function renderIcon(value: boolean) {
    if (value) {
      return (
        <span className={styles["wlv2__comparison-icon"]}>
          <Image
            src="/wlv2-checkmark-2.svg"
            width={32}
            height={32}
            alt="checkmark"
          />
        </span>
      );
    }
    else {
      return (
        <span className={styles["wlv2__comparison-icon"]}>
          <Image
            src="/wlv2-x.svg"
            width={32}
            height={32}
            alt="x"
          />
        </span>
      );
    }
  }

  return (
    <section className={styles["wlv2__comparison"]}>
      <motion.div
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 className={styles["wlv2__comparison-heading"]} variants={headerItem}>
          {heading}
        </motion.h2>
      </motion.div>

      <div className={styles["wlv2__comparison-container"]}>
        <div className={styles["wlv2__comparison-col-headers"]}>
          <div />
          <div className={styles["wlv2__comparison-col-header"]}>
            {herosLogo ? (
              <StrapiImage {...herosLogo} width={65} height={37} />
            ) : (
              "Heros"
            )}
          </div>
          <div className={styles["wlv2__comparison-col-header"]}>
            {othersLabel ?? "Others"}
          </div>
        </div>

        <motion.div
          className={styles["wlv2__comparison-table"]}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {rows?.map((row, idx) => (
            <motion.div key={idx} variants={fadePop} className={styles["wlv2__comparison-row"]}>
              <div className={styles["wlv2__comparison-cell"]}>{row.feature}</div>
              <div className={styles["wlv2__comparison-cell"]}>{renderIcon(row.heros)}</div>
              <div className={styles["wlv2__comparison-cell"]}>{renderIcon(row.others)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
