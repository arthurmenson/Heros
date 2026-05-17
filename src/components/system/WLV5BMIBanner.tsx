import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5BMIBannerProps {
  /** Bold qualifier headline, e.g. "BMI 27+?" */
  headline: string;
  /** Trailing tagline */
  tagline: string;
  /** CTA button — renders only when provided. Mobile callout typically omits. */
  cta?: { label: string; href: string };
  /** Render the half-circle arc visualization below the text (mobile flow).
   *  When true, the arc renders an inline SVG with 4 BMI markers and a
   *  two-color split at the qualifier threshold (default 27). */
  showArc?: boolean;
}

/**
 * WLV5 BMI eligibility banner — Figma 8585:185 (desktop banner) and
 * 8200:372 + arc viz (mobile qualifier section).
 *
 * Two modes:
 *  - Banner mode (showArc: false / default): horizontal row of headline +
 *    tagline + CTA. Used as a slim qualifier strip on desktop between hero
 *    and pricing.
 *  - Arc mode (showArc: true): same headline/tagline stacked centered with
 *    a half-circle BMI arc below showing the 0/24/33/40 markers.
 */
export default function WLV5BMIBanner({
  headline,
  tagline,
  cta,
  showArc,
}: WLV5BMIBannerProps) {
  return (
    <section
      className={`${styles["wlv5__bmi-banner"]} ${
        showArc ? styles["wlv5__bmi-banner--arc"] : ""
      }`}
    >
      <div className={styles["wlv5__bmi-banner-inner"]}>
        <p className={styles["wlv5__bmi-banner-headline"]}>{headline}</p>
        <p className={styles["wlv5__bmi-banner-tagline"]}>{tagline}</p>
        {cta && (
          <Link
            href={cta.href}
            rel="noopener noreferrer"
            className={styles["wlv5__bmi-banner-cta"]}
          >
            {cta.label}
          </Link>
        )}
      </div>

      {showArc && (
        <div
          className={styles["wlv5__bmi-banner-arc"]}
          role="img"
          aria-label="BMI scale showing qualifier range from 0 to 40"
        >
          {/* Figma 8200:350 — half-circle arc with two-tone gradient,
              0/24/33/40 markers, exported as a single SVG asset. */}
          <Image
            src="/wlv5/bmi-arc.svg"
            alt=""
            width={257}
            height={116}
            sizes="(max-width: 767px) 100vw, 257px"
            className={styles["wlv5__bmi-banner-arc-img"]}
          />
        </div>
      )}
    </section>
  );
}
