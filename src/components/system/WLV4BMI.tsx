import styles from "@/app/weight-loss-v4/styles.module.scss";
import Image from "next/image";

export interface WLV4BMIProps {
  disclaimer: string;
  title: string;
  description: string;
}

export default function WLV4BMI({ disclaimer, title, description }: WLV4BMIProps) {
  return (
    <section className={styles["wlv4__bmi"]}>
      <div className={styles["wlv4__bmi-header"]}>
        {disclaimer && <div className={styles["wlv4__bmi-disclaimer"]}>{disclaimer}</div>}
        {title && <h2 className={styles["wlv4__bmi-title"]}>{title}</h2>}
        {description && <p className={styles["wlv4__bmi-description"]}>{description}</p>}
      </div>
      <div className={styles["wlv4__bmi-image-container"]}>
        <Image
          src="/bmi.svg"
          alt="BMI"
          width={100}
          height={100}
          className={styles["wlv4__bmi-image"]}
        />
      </div>
    </section>
  );
}
