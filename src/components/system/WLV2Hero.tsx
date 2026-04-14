import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Feature, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";

export interface WLV2HeroProps {
  headline?: string;
  headlineBoldText?: string;
  subtext?: string;
  pricePrefix?: string;
  priceAmount?: string;
  priceSuffix?: string;
  paymentIcons?: ImageType[];
  paymentTag?: string;
  checklist?: Feature[];
  button?: ButtonLink;
  image?: ImageType;
}

export default function WLV2Hero({
  headline,
  headlineBoldText,
  subtext,
  pricePrefix,
  priceAmount,
  priceSuffix,
  paymentIcons,
  paymentTag,
  checklist,
  button,
  image,
}: WLV2HeroProps) {
  return (
    <section className={styles.wlv2__hero}>
      <div className={styles["wlv2__hero-content"]}>
        <h1 className={styles["wlv2__hero-headline"]}>
          {headline}{" "}
          <strong className={styles["wlv2__hero-headline-bold-text"]}>
            {headlineBoldText}
          </strong>
        </h1>

        <div className={styles["wlv2__hero-subtext"]}>{subtext}</div>

        <div className={styles["wlv2__hero-price-container"]}>
          <div className={styles["wlv2__hero-price"]}>
            {pricePrefix}{" "}
            <span className={styles["wlv2__hero-price-number"]}>
              {priceAmount}
            </span>
            {priceSuffix}
          </div>
          <div className={styles["wlv2__hero-payment-providers"]}>
            {paymentIcons?.map((icon, idx) => (
              <StrapiImage
                key={idx}
                {...icon}
                width={28}
                height={28}
              />
            ))}
            {paymentTag && (
              <span className={styles["wlv2__hero-payment-tag"]}>
                {paymentTag}
              </span>
            )}
          </div>
        </div>

        <ul className={styles["wlv2__checklist"]}>
          {checklist?.map((item, idx) => (
            <li key={idx} className={styles["wlv2__checklist-item"]}>
              {item.icon && (
                <StrapiImage
                  className={styles["wlv2__checklist-icon"]}
                  {...item.icon}
                  width={24}
                  height={24}
                />
              )}
              {item.text}
            </li>
          ))}
        </ul>

        {button && (
          <Link
            className={styles["wlv2__hero-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            {button.text}
          </Link>
        )}
      </div>

      {image && (
        <div className={styles["wlv2__hero-image"]}>
          <StrapiImage {...image} width={400} height={400} />
        </div>
      )}
    </section>
  );
}
