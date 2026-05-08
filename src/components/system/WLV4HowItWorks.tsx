import React from "react";
import styles from "@/app/weight-loss-v4/styles.module.scss";

export interface WLV4Image {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface WLV4Step {
  id: number;
  pretitle?: string;
  title?: string;
  description?: string;
  image?: WLV4Image;
  icon?: WLV4Image;
}

export interface WLV4Feature {
  id: number;
  title?: string;
  description?: string | null;
  image?: WLV4Image;
}

export interface WLV4HowItWorksProps {
  pretitle?: string;
  title?: string;
  description?: string;
  steps?: WLV4Step[];
  features?: WLV4Feature[];
}

export default function WLV4HowItWorks({
  pretitle,
  title,
  description,
  steps = [],
  features = [],
}: WLV4HowItWorksProps) {
  return (
    <section className={styles["wlv4__howitworks"]}>
      <div className={styles["wlv4__howitworks-inner"]}>
        <div className={styles["wlv4__howitworks-header"]}>
          {pretitle && <div className={styles["wlv4__howitworks-pretitle"]}>{pretitle}</div>}

          {title && (
            <h2
              className={styles["wlv4__howitworks-title"]}
              dangerouslySetInnerHTML={{ __html: title }}
            />
          )}

          {description && <p className={styles["wlv4__howitworks-description"]}>{description}</p>}
        </div>

        <div className={styles["wlv4__howitworks-steps"]}>
          {steps.map((s) => (
            <div key={s.id} className={styles["wlv4__howitworks-step"]}>
              <div className={styles["wlv4__howitworks-step-left"]}>
                {s.pretitle && <div className={styles["wlv4__howitworks-step-number"]}>{s.pretitle}</div>}

                {s.icon?.url && (
                  <div className={styles["wlv4__howitworks-step-icon"]}>
                    <img src={s.icon.url} alt={s.icon.alternativeText || s.title} />
                  </div>
                )}

                {s.title && <h3 className={styles["wlv4__howitworks-step-title"]}>{s.title}</h3>}

                <div className={styles["wlv4__howitworks-step-line"]} />

                {s.description && <p className={styles["wlv4__howitworks-step-desc"]}>{s.description}</p>}
              </div>

              <div className={styles["wlv4__howitworks-step-right"]}>
                <div className={styles["wlv4__howitworks-step-image-wrap"]}>
                  {s.image?.url && (
                    <img
                      src={s.image.url}
                      alt={s.image.alternativeText || s.title}
                      className={styles["wlv4__howitworks-step-image"]}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {features.length > 0 && (
          <div className={styles["wlv4__howitworks-features-wrap"]}>
            <ul className={styles["wlv4__howitworks-features"]}>
              {features.map((f) => (
                <li key={f.id} className={styles["wlv4__howitworks-features-item"]}>
                  {f.image?.url && (
                    <div className={styles["wlv4__howitworks-feature-icon"]}>
                      <img src={f.image.url} alt={f.title} />
                    </div>
                  )}
                  <span className={styles["wlv4__howitworks-feature-title"]}>{f.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
