import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5SameMoleculesProps {
  /** Centered dark headline at the top of the cream card */
  headline: string;
  /** Optional sub-line between headline and wordmark. Figma 8200:387
   *  "At a fraction of the price" — added 2026-05-17. */
  subtext?: string;
  /** Heros wordmark SVG that sits below the headline (Figma 8200:337) */
  wordmark?: { src: string; alt: string };
  /** Dark CTA pill (Figma 8200:348) */
  cta: { label: string; href: string };
}

/**
 * Mobile-only "Same molecules" cream callout — Figma 8200:335.
 *
 * Cream-peach card (#ffdca7) with centered Recoleta headline, big lowercase
 * "heros." wordmark below, and a dark pill CTA at the bottom.
 *
 * Renders only on <768px via the .wlv5__mobile-only utility. Mounting
 * position is set in page.tsx (after the BMI arc, before Why GLP-1).
 */
export default function WLV5SameMolecules({
  headline,
  subtext,
  wordmark,
  cta,
}: WLV5SameMoleculesProps) {
  return (
    <section
      className={`${styles.wlv5__same_molecules} ${styles["wlv5__mobile-only"]}`}
    >
      <div className={styles["wlv5__same_molecules-card"]}>
        <h2 className={styles["wlv5__same_molecules-headline"]}>{headline}</h2>

        {subtext && (
          <p className={styles["wlv5__same_molecules-subtext"]}>{subtext}</p>
        )}

        {wordmark && (
          <div
            className={styles["wlv5__same_molecules-wordmark"]}
            aria-hidden="true"
          >
            <Image
              src={wordmark.src}
              alt={wordmark.alt}
              width={335}
              height={98}
              sizes="(max-width: 767px) 90vw, 335px"
            />
          </div>
        )}

        <Link
          href={cta.href}
          rel="noopener noreferrer"
          className={styles["wlv5__same_molecules-cta"]}
        >
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
