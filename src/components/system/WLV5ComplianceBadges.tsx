import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5ComplianceBadgesProps {
  /** Left badge — Board-Certified Physicians (127×35 in Figma 8731:511) */
  boardCert: { src: string; alt: string };
  /** Right badge — HIPAA Compliant (103×44 in Figma 8731:513) */
  hipaa: { src: string; alt: string };
}

/**
 * Mobile-only compliance badges row — Figma 8731:510
 * (WLV5-V6-COMPLIANCE-BADGES).
 *
 * Two PNG badges side-by-side, opacity 0.9, sitting below the Medical Team
 * carousel and above the FAQ. Pure visual trust signal — no copy.
 */
export default function WLV5ComplianceBadges({
  boardCert,
  hipaa,
}: WLV5ComplianceBadgesProps) {
  return (
    <section
      className={`${styles.wlv5__compliance_badges} ${styles["wlv5__mobile-only"]}`}
      aria-label="Compliance certifications"
    >
      <div className={styles["wlv5__compliance_badges-item"]}>
        <Image
          src={boardCert.src}
          alt={boardCert.alt}
          width={127}
          height={35}
        />
      </div>
      <div className={styles["wlv5__compliance_badges-item"]}>
        <Image src={hipaa.src} alt={hipaa.alt} width={103} height={44} />
      </div>
    </section>
  );
}
