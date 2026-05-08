import React from "react";
import styles from "@/app/weight-loss-v4/styles.module.scss";

export interface WLV4Step {
  id: number;
  pretitle?: string;
  title?: string;
  description?: string;
}

export interface WLV4Feature {
  id: number;
  title?: string;
  description?: string | null;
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
        {pretitle && <div className={styles["wlv4__howitworks-pretitle"]}>{pretitle}</div>}

        {title && (
          <h2
            className={styles["wlv4__howitworks-title"]}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        )}

        {description && <p className={styles["wlv4__howitworks-description"]}>{description}</p>}

        <div className={styles["wlv4__howitworks-steps"]}>
          {steps.map((s) => (
            <div key={s.id} className={styles["wlv4__howitworks-step"]}>
              <div className={styles["wlv4__howitworks-step-left"]}>
                {s.pretitle && <div className={styles["wlv4__howitworks-step-number"]}>{s.pretitle}</div>}
                {s.title && <h3 className={styles["wlv4__howitworks-step-title"]}>{s.title}</h3>}
                {s.description && <p className={styles["wlv4__howitworks-step-desc"]}>{s.description}</p>}
              </div>

              <div className={styles["wlv4__howitworks-step-right"]}>
                <div className={styles["wlv4__howitworks-step-thumb"]} aria-hidden />
              </div>
            </div>
          ))}
        </div>

        {features.length > 0 && (
          <ul className={styles["wlv4__howitworks-features"]}>
            {features.map((f) => (
              <li key={f.id} className={styles["wlv4__howitworks-features-item"]}>
                <span className={styles["wlv4__howitworks-feature-title"]}>{f.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
