import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

interface MoleculeCard {
  image: { src: string; alt: string };
  tag: string;
  title: string;
  description: string;
  studied: { label: string; text: string };
  references: { label: string; text: string };
}

export interface WLV5EvidenceProps {
  heroImage: { src: string; alt: string };
  eyebrow: string;
  headline: string;
  subhead: string;
  cards: MoleculeCard[];
  disclaimer?: string;
}

/**
 * WLV5 Evidence — Figma node 8624:178 ("Rooted in evidence-based care")
 *
 * Cream-bg (#f8f5ef) full-width section with:
 *   1. Editorial hero image (rounded, full-width inside content rail)
 *   2. Centered eyebrow + Fraunces 56px headline + Fraunces 19px subhead
 *   3. Two molecule cards (Semaglutide / Tirzepatide) side-by-side with
 *      image, tag, title, description, divider, STUDIED IN, REFERENCES
 *   4. Editorial disclaimer line under the cards
 */
export default function WLV5Evidence({
  heroImage,
  eyebrow,
  headline,
  subhead,
  cards,
  disclaimer,
}: WLV5EvidenceProps) {
  return (
    <section className={styles.wlv5__evidence}>
      <div className={styles["wlv5__evidence-inner"]}>
        {/* Editorial hero image */}
        <div className={styles["wlv5__evidence-hero"]}>
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            width={1280}
            height={460}
            sizes="(max-width: 1024px) 100vw, 1216px"
            className={styles["wlv5__evidence-hero-img"]}
          />
        </div>

        {/* Heading group */}
        <div className={styles["wlv5__evidence-heading"]}>
          <span className={styles["wlv5__evidence-eyebrow"]}>{eyebrow}</span>
          <h2 className={styles["wlv5__evidence-headline"]}>{headline}</h2>
          <p className={styles["wlv5__evidence-subhead"]}>{subhead}</p>
        </div>

        {/* Molecule cards */}
        <div className={styles["wlv5__evidence-cards"]}>
          {cards.map((card) => (
            <article
              key={card.title}
              className={styles["wlv5__evidence-card"]}
            >
              <div className={styles["wlv5__evidence-card-image"]}>
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  width={540}
                  height={220}
                  sizes="(max-width: 768px) 100vw, 540px"
                  className={styles["wlv5__evidence-card-image-img"]}
                />
              </div>
              <span className={styles["wlv5__evidence-card-tag"]}>
                {card.tag}
              </span>
              <h3 className={styles["wlv5__evidence-card-title"]}>
                {card.title}
              </h3>
              <p className={styles["wlv5__evidence-card-description"]}>
                {card.description}
              </p>
              <hr className={styles["wlv5__evidence-card-divider"]} />
              <div className={styles["wlv5__evidence-card-meta"]}>
                <span className={styles["wlv5__evidence-card-meta-label"]}>
                  {card.studied.label}
                </span>
                <p className={styles["wlv5__evidence-card-meta-text"]}>
                  {card.studied.text}
                </p>
              </div>
              <div className={styles["wlv5__evidence-card-meta"]}>
                <span className={styles["wlv5__evidence-card-meta-label"]}>
                  {card.references.label}
                </span>
                <p
                  className={`${styles["wlv5__evidence-card-meta-text"]} ${styles["wlv5__evidence-card-meta-text--refs"]}`}
                >
                  {card.references.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial disclaimer */}
        {disclaimer && (
          <p className={styles["wlv5__evidence-disclaimer"]}>{disclaimer}</p>
        )}
      </div>
    </section>
  );
}
