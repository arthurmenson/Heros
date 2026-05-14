import { StrapiImage } from "./StrapiImage";
import { Image as ImageType } from "@/types";
import styles from "@/app/sexual-health-v2/styles.module.scss";
import Image from "next/image";

export interface SHV2ComparisonRow {
  title: string;
  description: string;
  logo: ImageType;
}

export interface SHV2ComparisonProps {
  heading?: string;
  description?: string;
  rows?: SHV2ComparisonRow[];
  footer_text: string;
}

export default function SHV2Comparison({
  heading,
  description,
  rows,
  footer_text
}: SHV2ComparisonProps) {
  return (
    <section className={styles["shv2__comparison"]}>
      <div className={styles["shv2__comparison-header"]}>
        <h2 className={styles["shv2__comparison-heading"]}>{heading}</h2>
        <div className={styles["shv2__comparison-description"]}>{description}</div>
      </div>

      <div className={styles["shv2__comparison-rows"]}>
        {rows?.map((row, idx) => (
          <div key={idx} className={styles["shv2__comparison-row"]}>
            <div className={styles["shv2__comparison-row-content"]}>
              <h3 className={styles["shv2__comparison-row-title"]}>{row.title}</h3>
              <p className={styles["shv2__comparison-row-description"]}>{row.description}</p>
            </div>
            <div className={styles["shv2__comparison-row-logo"]}>
              <StrapiImage {...row.logo} width={60} height={60} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles["shv2__comparison-footer"]}>
        <p className={styles["shv2__comparison-footer-text"]}>{footer_text}</p>
      </div>
    </section>
  );
}
