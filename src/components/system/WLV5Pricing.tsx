"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

// ---------------------------------------------------------------------------
// Shape — matches Figma 8200:* mobile pricing flow.
//   Top:  small eyebrow + centered "Compounded GLP-1s" heading
//   Then: Monthly / 3-Month toggle
//   Then: intro pricing card (price left, 3 bullets right, INTRO OFFER pill)
//   Then: "Buy now, Pay later with" row (Klarna + Afterpay)
//   Then: separate comparison heading "Why pay $1,000+?"
//   Then: Heros vs Others comparison (Heros: coral border; Others: $1,000 strikethrough)
//   Then: gradient-outline "Check Eligibility — 60 sec" CTA
// ---------------------------------------------------------------------------

export interface PricingTier {
  id: string;
  label: string;
  badgeLabel?: string; // e.g. "SAVE $102" inside the toggle pill
  introBadge: string; // e.g. "INTRO OFFER" pill in the price card
  price: string;
  /** Small inline text after the price ("first month", "every month", etc.) */
  priceSuffix?: string;
  per: string;
  note: string;
}

export interface WLV5PricingProps {
  eyebrow: string;
  heading: string;
  comparison: {
    heading: string;
  };
  compounded: {
    tiers: PricingTier[];
    bullets: string[];
  };
  payment: {
    label: string;
    icons: { src: string; alt: string }[];
  };
  brand: {
    heros: {
      label: string;
      price: string;
      per: string;
      features: string[];
    };
    others: {
      label: string;
      price: string;
      priceStrikethrough?: boolean;
      per: string;
      features: string[];
    };
  };
  cta: { label: string; href: string };
}

export default function WLV5Pricing({
  eyebrow,
  heading,
  comparison,
  compounded,
  payment,
  brand,
  cta,
}: WLV5PricingProps) {
  const [activeTier, setActiveTier] = useState<string>(compounded.tiers[0]?.id ?? "");
  const tier =
    compounded.tiers.find((t) => t.id === activeTier) ?? compounded.tiers[0];

  return (
    <section className={styles.wlv5__pricing}>
      {/* Section eyebrow + heading */}
      <div className={styles["wlv5__pricing-header"]}>
        <p className={styles["wlv5__pricing-eyebrow"]}>{eyebrow}</p>
        <h2 className={styles["wlv5__pricing-heading"]}>{heading}</h2>
      </div>

      {/* Toggle */}
      <div
        className={styles["wlv5__pricing-toggle"]}
        role="tablist"
        aria-label="Billing cadence"
      >
        {compounded.tiers.map((t) => {
          const isActive = t.id === activeTier;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTier(t.id)}
              className={`${styles["wlv5__pricing-toggle-btn"]} ${
                isActive ? styles["wlv5__pricing-toggle-btn--active"] : ""
              }`}
            >
              <span>{t.label}</span>
              {t.badgeLabel && (
                <span className={styles["wlv5__pricing-toggle-save"]}>
                  {t.badgeLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Intro pricing card (price left, bullets right) */}
      <div className={styles["wlv5__pricing-card"]}>
        <div className={styles["wlv5__pricing-card-left"]}>
          <span className={styles["wlv5__pricing-intro-pill"]}>
            {tier.introBadge}
          </span>
          <div className={styles["wlv5__pricing-price-row"]}>
            <span className={styles["wlv5__pricing-price-amount"]}>
              {tier.price}
            </span>
            {tier.priceSuffix && (
              <span className={styles["wlv5__pricing-price-suffix"]}>
                {tier.priceSuffix}
              </span>
            )}
          </div>
          <p className={styles["wlv5__pricing-price-note"]}>{tier.note}</p>
        </div>

        <ul className={styles["wlv5__pricing-card-bullets"]}>
          {compounded.bullets.map((b) => (
            <li key={b} className={styles["wlv5__pricing-card-bullet"]}>
              <span
                className={styles["wlv5__pricing-card-bullet-icon"]}
                aria-hidden="true"
              >
                ✓
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Payment partners row */}
      <div className={styles["wlv5__pricing-payment"]}>
        <span className={styles["wlv5__pricing-payment-label"]}>
          {payment.label}
        </span>
        <div className={styles["wlv5__pricing-payment-icons"]}>
          {payment.icons.map((icon) => (
            <span
              key={icon.alt}
              className={styles["wlv5__pricing-payment-icon"]}
            >
              <Image src={icon.src} alt={icon.alt} width={32} height={20} />
            </span>
          ))}
        </div>
      </div>

      {/* Comparison heading */}
      <h3 className={styles["wlv5__pricing-comparison-heading"]}>
        {comparison.heading}
      </h3>

      {/* Heros vs Others comparison */}
      <div className={styles["wlv5__pricing-compare"]}>
        {/* Heros — coral accent border */}
        <div
          className={`${styles["wlv5__pricing-compare-card"]} ${styles["wlv5__pricing-compare-card--heros"]}`}
        >
          <div className={styles["wlv5__pricing-compare-label"]}>
            {brand.heros.label}
          </div>
          <div className={styles["wlv5__pricing-compare-price"]}>
            <span className={styles["wlv5__pricing-compare-price-amount"]}>
              {brand.heros.price}
            </span>
          </div>
          <div className={styles["wlv5__pricing-compare-price-per"]}>
            {brand.heros.per}
          </div>
          <ul className={styles["wlv5__pricing-compare-features"]}>
            {brand.heros.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        {/* Others — muted, strikethrough price */}
        <div
          className={`${styles["wlv5__pricing-compare-card"]} ${styles["wlv5__pricing-compare-card--others"]}`}
        >
          <div className={styles["wlv5__pricing-compare-label"]}>
            {brand.others.label}
          </div>
          <div className={styles["wlv5__pricing-compare-price"]}>
            <span
              className={`${styles["wlv5__pricing-compare-price-amount"]} ${
                brand.others.priceStrikethrough
                  ? styles["wlv5__pricing-compare-price-amount--strike"]
                  : ""
              }`}
            >
              {brand.others.price}
            </span>
          </div>
          <div className={styles["wlv5__pricing-compare-price-per"]}>
            {brand.others.per}
          </div>
          <ul
            className={`${styles["wlv5__pricing-compare-features"]} ${styles["wlv5__pricing-compare-features--muted"]}`}
          >
            {brand.others.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Gradient outline CTA — "Check Eligibility — 60 sec" */}
      <Link
        href={cta.href}
        rel="noopener noreferrer"
        className={styles["wlv5__pricing-cta"]}
      >
        <span className={styles["wlv5__pricing-cta-bg"]} aria-hidden="true" />
        <span className={styles["wlv5__pricing-cta-text"]}>{cta.label}</span>
      </Link>
    </section>
  );
}
