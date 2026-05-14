"use client";

import styles from "@/app/weight-loss-v4/styles.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";
import { headerContainer, headerItem, fadePop } from "@/lib/motions";

export interface WLV4BMIProps {
  disclaimer: string;
  title: string;
  description: string;
}

export default function WLV4BMI({ disclaimer, title, description }: WLV4BMIProps) {
  return (
    <section className={styles["wlv4__bmi"]}>
      <motion.div variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__bmi-header"]}>
        {disclaimer && <motion.div variants={headerItem} className={styles["wlv4__bmi-disclaimer"]}>{disclaimer}</motion.div>}
        {title && <motion.h2 variants={headerItem} className={styles["wlv4__bmi-title"]}>{title}</motion.h2>}
        {description && <motion.p variants={headerItem} className={styles["wlv4__bmi-description"]}>{description}</motion.p>}
      </motion.div>
      <motion.div className={styles["wlv4__bmi-image-container"]} variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        <Image src="/bmi.svg" alt="BMI" width={100} height={100} className={styles["wlv4__bmi-image"]} />
      </motion.div>
    </section>
  );
}
