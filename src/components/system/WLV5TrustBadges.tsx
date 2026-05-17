import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

interface Badge {
  src: string;
  alt: string;
}

export interface WLV5TrustBadgesProps {
  badges: Badge[];
}

/**
 * Trust badges row — Figma mobile end-of-page strip (HIPAA, FDA,
 * Board-Certified Physicians, SSL Secure, 100% Satisfaction Guarantee).
 * Renders as a horizontal row centered, wraps to two rows on narrow phones.
 */
export default function WLV5TrustBadges({ badges }: WLV5TrustBadgesProps) {
  return (
    <section className={styles["wlv5__trustbadges"]}>
      <ul className={styles["wlv5__trustbadges-list"]}>
        {badges.map((b) => (
          <li key={b.alt} className={styles["wlv5__trustbadges-item"]}>
            <Image
              src={b.src}
              alt={b.alt}
              width={60}
              height={32}
              sizes="(max-width: 768px) 56px, 70px"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
