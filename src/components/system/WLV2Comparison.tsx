import { StrapiImage } from "./StrapiImage";
import { Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";
import Image from "next/image";

export interface WLV2ComparisonRow {
  feature: string;
  heros: boolean;
  others: boolean;
}

export interface WLV2ComparisonProps {
  heading?: string;
  herosLogo?: ImageType;
  othersLabel?: string;
  rows?: WLV2ComparisonRow[];
  checkIcon?: ImageType;
  xIcon?: ImageType;
}

export default function WLV2Comparison({
  heading,
  herosLogo,
  othersLabel,
  rows,
  checkIcon,
  xIcon,
}: WLV2ComparisonProps) {
  function renderIcon(value: boolean) {
    if (value) {
      return (
        <span className={styles["wlv2__comparison-icon"]}>
          <Image
            src="/wlv2-checkmark-2.svg"
            width={32}
            height={32}
            alt="checkmark"
          />
        </span>
      );
    }
    else {
      return (
        <span className={styles["wlv2__comparison-icon"]}>
          <Image
            src="/wlv2-x.svg"
            width={32}
            height={32}
            alt="x"
          />
        </span>
      );
    }
  }

  return (
    <section className={styles["wlv2__comparison"]}>
      <h2 className={styles["wlv2__comparison-heading"]}>{heading}</h2>

      <div className={styles["wlv2__comparison-container"]}>
        <div className={styles["wlv2__comparison-col-headers"]}>
          <div />
          <div className={styles["wlv2__comparison-col-header"]}>
            {herosLogo ? (
              <StrapiImage {...herosLogo} width={65} height={37} />
            ) : (
              "Heros"
            )}
          </div>
          <div className={styles["wlv2__comparison-col-header"]}>
            {othersLabel ?? "Others"}
          </div>
        </div>

        <div className={styles["wlv2__comparison-table"]}>
          {rows?.map((row, idx) => (
            <div key={idx} className={styles["wlv2__comparison-row"]}>
              <div className={styles["wlv2__comparison-cell"]}>
                {row.feature}
              </div>
              <div className={styles["wlv2__comparison-cell"]}>
                {renderIcon(row.heros)}
              </div>
              <div className={styles["wlv2__comparison-cell"]}>
                {renderIcon(row.others)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
