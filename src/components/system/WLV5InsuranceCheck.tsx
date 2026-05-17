import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5InsuranceCheckProps {
  /** Customer/transformation photo above the heading (Figma 8200:334). */
  photo?: { src: string; alt: string; width: number; height: number };
  /** Bold headline (Figma 8475:94 — "Check your insurance - free"). */
  headline: string;
  /** Smaller subhead below headline. */
  note: string;
  /** Primary black pill CTA (Figma 8200:277/8200:278). */
  cta: { label: string; href: string };
  /** Disclaimer line below the CTA (Figma 8200:279/8200:280). */
  disclaimer?: string;
}

/**
 * Insurance Check section — Figma mobile flow between Pricing gradient CTA
 * and BMI banner (nodes 8200:334 + 8475:94 + 8200:274).
 *
 * Layout (top → bottom):
 *   • Customer photo, full-width, rounded
 *   • "Check your insurance - free" headline (Recoleta SemiBold)
 *   • Subhead (Rethink Sans Regular)
 *   • Black pill "Start your GLP-1 Assessment -->" CTA
 *   • Italic-grey "*Individual results may vary..." disclaimer
 */
export default function WLV5InsuranceCheck({
  photo,
  headline,
  note,
  cta,
  disclaimer,
}: WLV5InsuranceCheckProps) {
  return (
    <section className={styles["wlv5__insurance"]}>
      <div className={styles["wlv5__insurance-inner"]}>
        {photo && (
          <div className={styles["wlv5__insurance-photo"]}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 767px) 100vw, 400px"
            />
          </div>
        )}

        <div className={styles["wlv5__insurance-text"]}>
          <h2 className={styles["wlv5__insurance-headline"]}>{headline}</h2>
          <p className={styles["wlv5__insurance-note"]}>{note}</p>
        </div>

        <Link
          href={cta.href}
          rel="noopener noreferrer"
          className={styles["wlv5__insurance-cta"]}
        >
          {cta.label}
        </Link>

        {disclaimer && (
          <p className={styles["wlv5__insurance-disclaimer"]}>{disclaimer}</p>
        )}
      </div>
    </section>
  );
}
