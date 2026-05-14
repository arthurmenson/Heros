import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Feature, Image as ImageType } from "@/types";
import styles from "@/app/sexual-health-v2/styles.module.scss";
import Image from "next/image";

export interface SHV2HeroProps {
  headline?: string;
  subtext?: string;
  pricePrefix?: string;
  priceAmount?: string;
  priceSuffix?: string;
  paymentIcons?: ImageType[];
  paymentTag?: string;
  checklist?: Feature[];
  button?: ButtonLink;
  image?: ImageType;
  rating: number;
  reviews: string;
  imageTitle: string;
  imageText: string;
}

export default function SHV2Hero({
  headline,
  subtext,
  pricePrefix,
  priceAmount,
  priceSuffix,
  paymentIcons,
  paymentTag,
  checklist,
  button,
  image,
  imageTitle,
  imageText,
  rating,
  reviews,
}: SHV2HeroProps) {
  const fullStar = "/full_star.svg";
  const halfStar = "/half_star.svg";
  const emptyStar = "/empty_star.svg";
  // Calculate the number of full, half, and empty stars based on the rating
  const fullStars = Math.floor(rating);
  const halfStars = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStars;

  return (
    <section className={styles.shv2__hero}>
      <div className={styles["shv2__hero-content"]}>
        <div className={styles["shv2__hero-meta"]}>
          <div className={styles["shv2__hero-ratings"]}>
            {[...Array(fullStars)].map((_, idx) => (
              <Image
                key={`full-${idx}`}
                src={fullStar}
                alt="Full Star"
                width={18}
                height={18}
              />
            ))}
            {[...Array(halfStars)].map((_, idx) => (
              <Image
                key={`half-${idx}`}
                src={halfStar}
                alt="Half Star"
                width={18}
                height={18}
              />
            ))}
            {[...Array(emptyStars)].map((_, idx) => (
              <Image
                key={`empty-${idx}`}
                src={emptyStar}
                alt="Empty Star"
                width={18}
                height={18}
              />
            ))}
          </div>
          <span className={styles["shv2__hero-ratings-number"]}>{rating}/5</span>
          <span className={styles["shv2__hero-reviews"]}>{reviews}</span>
        </div>
        <div className={styles["shv2__hero-payment-providers"]}>
          {paymentIcons?.map((icon, idx) => (
            <StrapiImage
              key={idx}
              {...icon}
              width={28}
              height={28}
            />
          ))}
          {paymentTag && (
            <span className={styles["shv2__hero-payment-tag"]}>
              {paymentTag}
            </span>
          )}
        </div>
        <h1 className={styles["shv2__hero-headline"]}>
          {headline}
        </h1>

        <div className={styles["shv2__hero-subtext"]}>{subtext}</div>

        <div className={styles["shv2__hero-price-container"]}>
          <div className={styles["shv2__hero-price"]}>
            {pricePrefix}{" "}
            <span className={styles["shv2__hero-price-number"]}>
              {priceAmount}
            </span>
            {priceSuffix}
          </div>
        </div>

        <ul className={styles["shv2__checklist"]}>
          {checklist?.map((item, idx) => (
            <li key={idx} className={styles["shv2__checklist-item"]}>
              {item.icon && (
                <StrapiImage
                  className={styles["shv2__checklist-icon"]}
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
            className={styles["shv2__hero-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            {button.text}
          </Link>
        )}
      </div>

      {image && (
        <div className={styles["shv2__hero-image"]}>
          <StrapiImage {...image} width={400} height={400} />
          {imageTitle && (
            <div className={styles["shv2__hero-image-overlay"]}>
              <span className={styles["shv2__hero-image-title"]}>
                {imageTitle}
              </span>
              <span className={styles["shv2__hero-image-text"]}>
                {imageText}
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
