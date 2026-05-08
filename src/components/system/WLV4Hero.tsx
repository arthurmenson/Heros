import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v4/styles.module.scss";

export interface WLV4HeroProps {
  headline?: string;
  subtext?: string;
  button?: ButtonLink;
  image?: ImageType;
  features?: Array<{
    id: number;
    title: string;
    description?: string;
    image?: ImageType;
  }>;
}

export default function WLV4Hero({
  headline,
  subtext,
  button,
  image,
  features,
}: WLV4HeroProps) {
  return (
    <section className={styles.wlv4__hero}>
      <div className={styles["wlv4__hero-content"]}>
        {headline && (
          <h1 className={styles["wlv4__hero-headline"]}>{headline}</h1>
        )}

        {subtext && (
          <div
            className={styles["wlv4__hero-subtext"]}
            dangerouslySetInnerHTML={{ __html: subtext }}
          />
        )}

        {image && (
          <div className={styles["wlv4__hero-mobile-image"]}>
            <StrapiImage {...image} width={600} height={480} />
          </div>
        )}

        {button && (
          <Link
            className={styles["wlv4__hero-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            {button.text}
          </Link>
        )}

        {features && features.length > 0 && (
          <ul className={styles["wlv4__hero-features"]}>
            {features.map((item) => (
              <li key={item.id} className={styles["wlv4__hero-features-item"]}>
                {item.image && (
                  <div className={styles["wlv4__hero-features-icon"]}>
                    <StrapiImage {...item.image} width={36} height={36} />
                  </div>
                )}
                <div className={styles["wlv4__hero-features-body"]}>
                  <div className={styles["wlv4__hero-features-title"]}>{item.title}</div>
                  {item.description && (
                    <div className={styles["wlv4__hero-features-description"]}>{item.description}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {image && (
        <div className={styles["wlv4__hero-image"]}>
          <StrapiImage {...image} width={600} height={480} />
        </div>
      )}
    </section>
  );
}
