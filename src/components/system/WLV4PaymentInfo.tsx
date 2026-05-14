"use client";

import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

export interface WLV4PaymentInfoProps {
  title?: string;
  plan_title?: string;
  plan_monthly_price?: string;
  plan_total?: string;
  financing_title?: string;
  financing_icons?: ImageType[];
  comparison_title?: string;
  heros_price?: string;
  heros_description?: string;
  others_price?: string;
  others_description?: string;
  button?: ButtonLink;
}

export default function WLV4PaymentInfo({
  title,
  plan_title,
  plan_monthly_price,
  plan_total,
  financing_title,
  financing_icons,
  comparison_title,
  heros_price,
  heros_description,
  others_price,
  others_description,
  button,
}: WLV4PaymentInfoProps) {
  return (
    <section className={styles["wlv4__payment-info"]}>
      <motion.h2 variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__payment-info-title"]}>{title}</motion.h2>
      <motion.div className={styles["wlv4__payment-info-card"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        <motion.div className={styles["wlv4__payment-info-card-left"]} variants={fadePop}>
          {plan_title && <div className={styles["wlv4__payment-info-plan-title"]}>{plan_title}</div>}
        </motion.div>

        <motion.div className={styles["wlv4__payment-info-card-right"]} variants={fadePop}>
          {plan_monthly_price && (
            <div className={styles["wlv4__payment-info-price"]}>
              <span className={styles["wlv4__payment-info-price-amount"]}>{plan_monthly_price}</span>
              <span className={styles["wlv4__payment-info-price-per"]}> per month</span>
            </div>
          )}
          {plan_total && <div className={styles["wlv4__payment-info-total"]}>Just <strong>{plan_total}</strong> total</div>}
        </motion.div>
      </motion.div>

      {financing_title && (
        <motion.div className={styles["wlv4__payment-info-financing-row"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <motion.div className={styles["wlv4__payment-info-financing-title"]} variants={fadePop}>{financing_title}</motion.div>
          <motion.div className={styles["wlv4__payment-info-financing-icons"]} variants={fadePop}>
            {financing_icons?.map((icon) => (
              <div key={icon.id} className={styles["wlv4__payment-info-financing-icon"]}>
                <StrapiImage {...icon} width={28} height={28} />
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}

      {comparison_title && <motion.h3 variants={headerItem} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__payment-info-comparison-title"]}>{comparison_title}</motion.h3>}

      <motion.div className={styles["wlv4__payment-info-comparison-grid"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        <motion.div className={styles["wlv4__payment-info-comparison-card"]} variants={fadePop}>
          <div className={styles["wlv4__payment-info-comparison-card-header"]}>Heros</div>
          <div className={styles["wlv4__payment-info-comparison-card-price"]}>{heros_price}<span className={styles["wlv4__payment-info-comparison-card-price-per"]}>/month</span></div>
          {heros_description && <div className={styles["wlv4__payment-info-comparison-card-desc"]} dangerouslySetInnerHTML={{ __html: heros_description }} />}
        </motion.div>

        <motion.div className={`${styles["wlv4__payment-info-comparison-card"]} ${styles["wlv4__payment-info-comparison-card--muted"]}`} variants={fadePop}>
          <div className={styles["wlv4__payment-info-comparison-card-header"]}>Others</div>
          <div className={styles["wlv4__payment-info-comparison-card-price-muted"]}>{others_price}<span className={styles["wlv4__payment-info-comparison-card-price-per"]}>/month</span></div>
          {others_description && <div className={styles["wlv4__payment-info-comparison-card-desc"]} dangerouslySetInnerHTML={{ __html: others_description }} />}
        </motion.div>
      </motion.div>

      {button && (
        <motion.div className={styles["wlv4__payment-info-cta-row"]} variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <Link className={styles["wlv4__payment-info-cta"]} href={button.href} target={button.target ?? "_blank"} rel="noopener noreferrer">
            <div className={styles["wlv4__payment-info-cta-bg"]}></div>
            <span className={styles["wlv4__payment-info-cta-text"]}>{button.text}</span>
          </Link>
        </motion.div>
      )}
    </section>
  );
}
