import { StrapiImage } from "./StrapiImage";
import { Image as ImageType } from "@/types";
import styles from "@/app/sexual-health-v2/styles.module.scss";

export interface SHV2BenefitsProps {
  heading?: string;
  description?: string;
  image?: ImageType;
  outlineText?: string;
  benefits?: { content: string }[];
}

export default function SHV2Benefits({
  heading,
  description,
  image,
}: SHV2BenefitsProps) {
  return (
    <section className={styles["shv2__benefits"]}>
      <div className={styles["shv2__benefits-header"]}>
        <h2 className={styles["shv2__benefits-title"]}>{heading}</h2>
        <div className={styles["shv2__benefits-description"]}>{description}</div>
      </div>

      <div className={styles["shv2__benefits-image-container"]}>
        {image && <StrapiImage {...image} width={500} height={720} />}
      </div>
    </section>
  );
}
