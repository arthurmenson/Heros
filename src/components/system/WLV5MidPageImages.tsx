import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5MidPageImagesProps {
  /** Top image — Figma 8776:297 (331×260) */
  imageOne: { src: string; alt: string; width: number; height: number };
  /** Bottom image — Figma 8776:300 (330×328) */
  imageTwo: { src: string; alt: string; width: number; height: number };
}

/**
 * Mobile-only mid-page editorial images — Figma 8776:297 + 8776:300
 * (WLV5-V6-IMAGE-37-38).
 *
 * Two stacked rounded-corner photos sitting between MadeHere and
 * CustomerSays. No copy attached — pure brand/editorial breathers.
 */
export default function WLV5MidPageImages({
  imageOne,
  imageTwo,
}: WLV5MidPageImagesProps) {
  return (
    <section
      className={`${styles.wlv5__midpage_images} ${styles["wlv5__mobile-only"]}`}
      aria-label="Lifestyle"
    >
      <div className={styles["wlv5__midpage_images-card"]}>
        <Image
          src={imageOne.src}
          alt={imageOne.alt}
          width={imageOne.width}
          height={imageOne.height}
          sizes="(max-width: 767px) 92vw, 331px"
        />
      </div>
      <div className={styles["wlv5__midpage_images-card"]}>
        <Image
          src={imageTwo.src}
          alt={imageTwo.alt}
          width={imageTwo.width}
          height={imageTwo.height}
          sizes="(max-width: 767px) 92vw, 330px"
        />
      </div>
    </section>
  );
}
