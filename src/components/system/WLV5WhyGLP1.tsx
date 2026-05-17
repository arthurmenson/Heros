import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

interface Mechanism {
  label: string;
}

export interface WLV5WhyGLP1Props {
  headline: string;
  subhead: string;
  /** Central vial illustration (Figma 8200:452). */
  centerImage: { src: string; alt: string };
  /** 4 short mechanism labels positioned around the vial.
   *  Order: [TL, TR, BL, BR] matching Figma 8200:464 / 8200:469 /
   *  8200:459 / 8200:473. */
  mechanisms: Mechanism[];
  /** Beige caption pill at the bottom of the card (Figma 8200:454). */
  disclaimer: string;
}

/**
 * WLV5 Why GLP-1 Helps With Weight Loss — Figma 8200:446.
 *
 * Mobile renders a white rounded card containing:
 *   • Central vial illustration
 *   • 4 mechanism labels at corners (TL/TR/BL/BR)
 *   • Beige caption pill near the bottom
 * Heading + subhead sit above the card. Desktop CSS reflows into a
 * side-by-side split layout at >=1024px.
 */
export default function WLV5WhyGLP1({
  headline,
  subhead,
  centerImage,
  mechanisms,
  disclaimer,
}: WLV5WhyGLP1Props) {
  const [tl, tr, bl, br] = mechanisms;
  return (
    <section className={styles["wlv5__whyglp1"]}>
      <div className={styles["wlv5__whyglp1-inner"]}>
        <div className={styles["wlv5__whyglp1-header"]}>
          <h2 className={styles["wlv5__whyglp1-headline"]}>{headline}</h2>
          <p className={styles["wlv5__whyglp1-subhead"]}>{subhead}</p>
        </div>

        <div
          className={styles["wlv5__whyglp1-diagram"]}
          role="img"
          aria-label="GLP-1 mechanisms of action visualization"
        >
          {/* Central vial — Figma 8200:452 (344×491 inside 361×555 card) */}
          <div className={styles["wlv5__whyglp1-vial"]}>
            <Image
              src={centerImage.src}
              alt={centerImage.alt}
              width={344}
              height={491}
              sizes="(max-width: 767px) 88vw, 344px"
            />
          </div>

          {/* Dashed connector arrows from each label to the central vial.
              SVG assets are exported from Figma 8200:455/460/465/470. They
              sit decoratively behind the labels. */}
          <Image
            src="/wlv5/why-glp1-arrow-tr.svg"
            alt=""
            aria-hidden="true"
            width={144}
            height={141}
            className={`${styles["wlv5__whyglp1-arrow"]} ${styles["wlv5__whyglp1-arrow--tl"]}`}
          />
          <Image
            src="/wlv5/why-glp1-arrow-br.svg"
            alt=""
            aria-hidden="true"
            width={86}
            height={104}
            className={`${styles["wlv5__whyglp1-arrow"]} ${styles["wlv5__whyglp1-arrow--tr"]}`}
          />
          <Image
            src="/wlv5/why-glp1-arrow-tl.svg"
            alt=""
            aria-hidden="true"
            width={140}
            height={142}
            className={`${styles["wlv5__whyglp1-arrow"]} ${styles["wlv5__whyglp1-arrow--bl"]}`}
          />
          <Image
            src="/wlv5/why-glp1-arrow-bl.svg"
            alt=""
            aria-hidden="true"
            width={67}
            height={47}
            className={`${styles["wlv5__whyglp1-arrow"]} ${styles["wlv5__whyglp1-arrow--br"]}`}
          />

          {/* 4 mechanism labels at corners. Each has a small dot icon
              + the label text. Positions tuned to Figma 8200:464/469/459/473. */}
          {tl && (
            <div
              className={`${styles["wlv5__whyglp1-label"]} ${styles["wlv5__whyglp1-label--tl"]}`}
            >
              <span
                className={styles["wlv5__whyglp1-label-dot"]}
                aria-hidden="true"
              />
              <span>{tl.label}</span>
            </div>
          )}
          {tr && (
            <div
              className={`${styles["wlv5__whyglp1-label"]} ${styles["wlv5__whyglp1-label--tr"]}`}
            >
              <span
                className={styles["wlv5__whyglp1-label-dot"]}
                aria-hidden="true"
              />
              <span>{tr.label}</span>
            </div>
          )}
          {bl && (
            <div
              className={`${styles["wlv5__whyglp1-label"]} ${styles["wlv5__whyglp1-label--bl"]}`}
            >
              <span
                className={styles["wlv5__whyglp1-label-dot"]}
                aria-hidden="true"
              />
              <span>{bl.label}</span>
            </div>
          )}
          {br && (
            <div
              className={`${styles["wlv5__whyglp1-label"]} ${styles["wlv5__whyglp1-label--br"]}`}
            >
              <span
                className={styles["wlv5__whyglp1-label-dot"]}
                aria-hidden="true"
              />
              <span>{br.label}</span>
            </div>
          )}

          {/* Caption pill — Figma 8200:453/454 */}
          <p className={styles["wlv5__whyglp1-caption"]}>{disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
