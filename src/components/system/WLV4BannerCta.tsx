import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v4/styles.module.scss";

export interface WLV4BannerCtaProps {
  title?: string;
  description?: string;
  image?: ImageType | null;
  icon?: ImageType | null;
  button?: ButtonLink | null;
}

export default function WLV4BannerCta({
  title,
  description,
  image,
  icon,
  button,
}: WLV4BannerCtaProps) {
  return (
    <section className={styles["wlv4__banner-cta"]}>
      <div className={styles["wlv4__banner-cta-card"]}>
        {image && (
          <div className={styles["wlv4__banner-cta-thumb"]}>
            <StrapiImage {...image} width={300} height={400} />
          </div>
        )}

        <div className={styles["wlv4__banner-cta-content-container"]}>
          <div className={styles["wlv4__banner-cta-content"]}>
            {icon && (
              <div className={styles["wlv4__banner-cta-icon"]}>
                <StrapiImage {...icon} width={34} height={34} />
              </div>
            )}

            <div className={styles["wlv4__banner-cta-body"]}>
              {title && (
                <div className={styles["wlv4__banner-cta-title"]}>{title}</div>
              )}
              {description && (
                <div className={styles["wlv4__banner-cta-description"]}>{description}</div>
              )}
            </div>
          </div>

          {button && (
            <Link
              href={button.href}
              target={button.target ?? "_self"}
              rel="noopener noreferrer"
              className={styles["wlv4__banner-cta-button"]}
            >
              {button.text}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
