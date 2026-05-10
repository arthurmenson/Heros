"use client";

import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Feature, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface WLV2HeroProps {
  headline?: string;
  headlineBoldText?: string;
  subtext?: string;
  pricePrefix?: string;
  priceAmount?: string;
  priceSuffix?: string;
  paymentIcons?: ImageType[];
  paymentTag?: string;
  checklist?: Feature[];
  button?: ButtonLink;
  image?: ImageType;
}

export default function WLV2Hero({
  headline,
  headlineBoldText,
  subtext,
  pricePrefix,
  priceAmount,
  priceSuffix,
  paymentIcons,
  paymentTag,
  checklist,
  button,
  image,
}: WLV2HeroProps) {
  return (
    <section className={styles.wlv2__hero}>
      <div className={styles["wlv2__hero-content"]}>
        <motion.div variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <motion.h1 className={styles["wlv2__hero-headline"]} variants={headerItem}>
            {headline} <strong className={styles["wlv2__hero-headline-bold-text"]}>{headlineBoldText}</strong>
          </motion.h1>
          {subtext && <motion.div className={styles["wlv2__hero-subtext"]} variants={headerItem} dangerouslySetInnerHTML={{ __html: subtext }} />}
        </motion.div>

        <motion.div className={styles["wlv2__hero-price-container"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <motion.div className={styles["wlv2__hero-price"]} variants={fadePop}>
            {pricePrefix} <span className={styles["wlv2__hero-price-number"]}>{priceAmount}</span>
            {priceSuffix}
          </motion.div>
          <motion.div className={styles["wlv2__hero-payment-providers"]} variants={fadePop}>
            {paymentIcons?.map((icon, idx) => (
              <StrapiImage key={idx} {...icon} width={28} height={28} />
            ))}
            {paymentTag && <span className={styles["wlv2__hero-payment-tag"]}>{paymentTag}</span>}
          </motion.div>
        </motion.div>

        <motion.ul className={styles["wlv2__checklist"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {checklist?.map((item, idx) => (
            <motion.li key={idx} variants={fadePop} className={styles["wlv2__checklist-item"]}>
              {item.icon && <StrapiImage className={styles["wlv2__checklist-icon"]} {...item.icon} width={24} height={24} />}
              {item.text}
            </motion.li>
          ))}
        </motion.ul>

        {button && (
          <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <Link className={styles["wlv2__hero-cta"]} href={button.href} target={button.target ?? "_blank"} rel="noopener noreferrer">
              {button.text}
            </Link>
          </motion.div>
        )}
      </div>

      {image && (
        <motion.div className={styles["wlv2__hero-image"]} variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <StrapiImage {...image} width={400} height={400} />
        </motion.div>
      )}
    </section>
  );
}
