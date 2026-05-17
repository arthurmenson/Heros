import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

interface CareStep {
  number: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
}

export interface WLV5CareStepsProps {
  eyebrow: string;
  /** Heading is split into two lines per Figma: primary (Recoleta
   *  SemiBold) and emphasis (Recoleta italic, "Guided by experts."). */
  heading: string | { primary: string; emphasis: string };
  subhead: string;
  steps: CareStep[];
  features?: string[];
}

/**
 * "Your care, made simple. Guided by experts." — Figma mobile flow
 * around the y=4266 area (image 28 in the metadata). Eyebrow pill +
 * 2-line display heading + subhead, then 3 step cards (text left,
 * image right). Optional features row below.
 */
export default function WLV5CareSteps({
  eyebrow,
  heading,
  subhead,
  steps,
  features,
}: WLV5CareStepsProps) {
  const headingPrimary =
    typeof heading === "string" ? heading : heading.primary;
  const headingEmphasis =
    typeof heading === "string" ? undefined : heading.emphasis;

  return (
    <section className={styles["wlv5__care"]}>
      <div className={styles["wlv5__care-inner"]}>
        <div className={styles["wlv5__care-header"]}>
          <span className={styles["wlv5__care-eyebrow"]}>{eyebrow}</span>
          <h2 className={styles["wlv5__care-heading"]}>
            <span className={styles["wlv5__care-heading-primary"]}>
              {headingPrimary}
            </span>
            {headingEmphasis && (
              <>
                {" "}
                <span className={styles["wlv5__care-heading-emphasis"]}>
                  {headingEmphasis}
                </span>
              </>
            )}
          </h2>
          <p className={styles["wlv5__care-subhead"]}>{subhead}</p>
        </div>

        <ol className={styles["wlv5__care-steps"]}>
          {steps.map((step) => (
            <li key={step.number} className={styles["wlv5__care-step"]}>
              <div className={styles["wlv5__care-step-text"]}>
                <span className={styles["wlv5__care-step-number"]}>
                  {step.number}
                </span>
                <h3 className={styles["wlv5__care-step-title"]}>
                  {step.title}
                </h3>
                <p className={styles["wlv5__care-step-desc"]}>
                  {step.description}
                </p>
              </div>
              <div className={styles["wlv5__care-step-image"]}>
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  width={450}
                  height={400}
                  sizes="(max-width: 768px) 50vw, 380px"
                />
              </div>
            </li>
          ))}
        </ol>

        {features && features.length > 0 && (
          <ul className={styles["wlv5__care-features"]}>
            {features.map((f) => (
              <li key={f} className={styles["wlv5__care-feature"]}>
                <span
                  className={styles["wlv5__care-feature-dot"]}
                  aria-hidden="true"
                />
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
