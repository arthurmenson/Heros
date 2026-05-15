"use client";

import { useState } from "react";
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

type Tier = "monthly" | "bundle";

// Intro tier copy lives in code because the current Strapi `block.wlv-4-payment-info`
// schema only supports a single plan. Once a `plans` repeater is added to that
// component, move these values to CMS-driven fields.
const INTRO_TIER = {
  pillLabel: "Monthly",
  price: "$149",
  per: "first month",
  detail: "Then $199/mo · Cancel anytime",
  bullets: ["Cancel anytime", "No insurance needed", "No hidden fees"],
};

const BUNDLE_DEFAULTS = {
  pillLabel: "3-Month",
  per: "/month",
  bullets: ["Locked-in price", "No auto-renew", "Best per-month value"],
};

const SAVINGS = "$102"; // 3 × $199 − $495 (the recurring monthly anchor vs bundle total)

export default function WLV4PaymentInfo({
  title,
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
  const [tier, setTier] = useState<Tier>("bundle");

  return (
    <section className={styles["wlv4__payment-info"]}>
      <motion.h2
        variants={headerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className={styles["wlv4__payment-info-title"]}
      >
        {title}
      </motion.h2>

      {/* Pricing toggle ------------------------------------------------- */}
      <div
        className={styles["wlv4__payment-info-toggle"]}
        role="tablist"
        aria-label="Pricing plan"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tier === "monthly"}
          onClick={() => setTier("monthly")}
          className={`${styles["wlv4__payment-info-toggle-btn"]} ${
            tier === "monthly"
              ? styles["wlv4__payment-info-toggle-btn--active"]
              : ""
          }`}
        >
          {INTRO_TIER.pillLabel}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tier === "bundle"}
          onClick={() => setTier("bundle")}
          className={`${styles["wlv4__payment-info-toggle-btn"]} ${
            tier === "bundle"
              ? styles["wlv4__payment-info-toggle-btn--active"]
              : ""
          }`}
        >
          {BUNDLE_DEFAULTS.pillLabel}
          <span className={styles["wlv4__payment-info-toggle-badge"]}>
            Save {SAVINGS}
          </span>
        </button>
      </div>

      {/* Active plan card ----------------------------------------------- */}
      <motion.div
        key={tier}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className={styles["wlv4__payment-info-plan-card"]}
        role="tabpanel"
      >
        {tier === "monthly" ? (
          <>
            <div className={styles["wlv4__payment-info-plan-card-left"]}>
              <div className={styles["wlv4__payment-info-plan-card-eyebrow"]}>
                Intro offer
              </div>
              <div
                className={styles["wlv4__payment-info-plan-card-price-row"]}
              >
                <span className={styles["wlv4__payment-info-price-amount"]}>
                  {INTRO_TIER.price}
                </span>
                <span className={styles["wlv4__payment-info-price-per"]}>
                  {INTRO_TIER.per}
                </span>
              </div>
              <div className={styles["wlv4__payment-info-plan-card-detail"]}>
                {INTRO_TIER.detail}
              </div>
            </div>
            <ul className={styles["wlv4__payment-info-plan-card-bullets"]}>
              {INTRO_TIER.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className={styles["wlv4__payment-info-plan-card-left"]}>
              <div className={styles["wlv4__payment-info-plan-card-eyebrow"]}>
                Best value
              </div>
              <div
                className={styles["wlv4__payment-info-plan-card-price-row"]}
              >
                <span className={styles["wlv4__payment-info-price-amount"]}>
                  {plan_monthly_price ?? "$165"}
                </span>
                <span className={styles["wlv4__payment-info-price-per"]}>
                  {BUNDLE_DEFAULTS.per}
                </span>
              </div>
              <div className={styles["wlv4__payment-info-plan-card-detail"]}>
                {plan_total ?? "$495"} paid once · save {SAVINGS} vs monthly
              </div>
            </div>
            <ul className={styles["wlv4__payment-info-plan-card-bullets"]}>
              {BUNDLE_DEFAULTS.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </>
        )}
      </motion.div>

      {/* Financing row (existing) --------------------------------------- */}
      {financing_title && (
        <motion.div
          className={styles["wlv4__payment-info-financing-row"]}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className={styles["wlv4__payment-info-financing-title"]}
            variants={fadePop}
          >
            {financing_title}
          </motion.div>
          <motion.div
            className={styles["wlv4__payment-info-financing-icons"]}
            variants={fadePop}
          >
            {financing_icons?.map((icon) => (
              <div
                key={icon.id}
                className={styles["wlv4__payment-info-financing-icon"]}
              >
                <StrapiImage {...icon} width={28} height={28} />
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}

      {/* Comparison vs retail (existing) -------------------------------- */}
      {comparison_title && (
        <motion.h3
          variants={headerItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className={styles["wlv4__payment-info-comparison-title"]}
        >
          {comparison_title}
        </motion.h3>
      )}

      <motion.div
        className={styles["wlv4__payment-info-comparison-grid"]}
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className={styles["wlv4__payment-info-comparison-card"]}
          variants={fadePop}
        >
          <div className={styles["wlv4__payment-info-comparison-card-header"]}>
            Heros
          </div>
          <div className={styles["wlv4__payment-info-comparison-card-price"]}>
            {heros_price}
            <span
              className={styles["wlv4__payment-info-comparison-card-price-per"]}
            >
              /month
            </span>
          </div>
          {heros_description && (
            <div
              className={styles["wlv4__payment-info-comparison-card-desc"]}
              dangerouslySetInnerHTML={{ __html: heros_description }}
            />
          )}
        </motion.div>

        <motion.div
          className={`${styles["wlv4__payment-info-comparison-card"]} ${styles["wlv4__payment-info-comparison-card--muted"]}`}
          variants={fadePop}
        >
          <div className={styles["wlv4__payment-info-comparison-card-header"]}>
            Others
          </div>
          <div
            className={
              styles["wlv4__payment-info-comparison-card-price-muted"]
            }
          >
            {others_price}
            <span
              className={styles["wlv4__payment-info-comparison-card-price-per"]}
            >
              /month
            </span>
          </div>
          {others_description && (
            <div
              className={styles["wlv4__payment-info-comparison-card-desc"]}
              dangerouslySetInnerHTML={{ __html: others_description }}
            />
          )}
        </motion.div>
      </motion.div>

      {button && (
        <motion.div
          className={styles["wlv4__payment-info-cta-row"]}
          variants={fadePop}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Link
            className={styles["wlv4__payment-info-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            <div className={styles["wlv4__payment-info-cta-bg"]}></div>
            <span className={styles["wlv4__payment-info-cta-text"]}>
              {button.text}
            </span>
          </Link>
        </motion.div>
      )}
    </section>
  );
}
