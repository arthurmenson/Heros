import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5LovedByThousandsProps {
  /** Single line of social proof copy, sits above Pricing on mobile */
  label: string;
}

/**
 * Mobile-only "Loved by thousands" eyebrow — Figma 8782:193
 * (WLV5-V6-LOVED-BY-THOUSANDS).
 *
 * Single line of Plus Jakarta Sans Medium 14px text, color #32231d,
 * letter-spacing -0.14px. Sits centered between TrustStrip and Pricing
 * as a low-key social proof beat.
 */
export default function WLV5LovedByThousands({
  label,
}: WLV5LovedByThousandsProps) {
  return (
    <p
      className={`${styles.wlv5__loved_by_thousands} ${styles["wlv5__mobile-only"]}`}
    >
      {label}
    </p>
  );
}
