import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5TrustStripItem {
  icon: { src: string; alt: string; width: number; height: number };
  heading: string;
  subhead: string;
}

export interface WLV5TrustStripProps {
  items: ReadonlyArray<WLV5TrustStripItem>;
}

/**
 * Mobile trust strip — Figma 8618:672.
 *
 * Light-grey full-bleed band sitting between the Hero photo and the
 * pricing comparison. Two columns separated by a vertical divider:
 *   • Compounded in the USA / By State-licensed pharmacies
 *   • FDA-Registered Facilities / Registered & Inspected
 *
 * Mobile-only — desktop uses the trust pills rendered inside the Hero.
 */
export default function WLV5TrustStrip({ items }: WLV5TrustStripProps) {
  return (
    <section
      className={`${styles["wlv5__trust-strip"]} ${styles["wlv5__mobile-only"]}`}
      aria-label="Compliance and pharmacy credentials"
    >
      <div className={styles["wlv5__trust-strip-row"]}>
        {items.map((item, idx) => (
          <div key={item.heading} className={styles["wlv5__trust-strip-item"]}>
            <div className={styles["wlv5__trust-strip-icon"]}>
              <Image
                src={item.icon.src}
                alt={item.icon.alt}
                width={item.icon.width}
                height={item.icon.height}
              />
            </div>
            <div className={styles["wlv5__trust-strip-text"]}>
              <p className={styles["wlv5__trust-strip-heading"]}>
                {item.heading}
              </p>
              <p className={styles["wlv5__trust-strip-subhead"]}>
                {item.subhead}
              </p>
            </div>
            {idx === 0 && items.length > 1 && (
              <span
                className={styles["wlv5__trust-strip-divider"]}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
