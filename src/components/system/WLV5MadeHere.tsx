import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5MadeHereCredential {
  icon: { src: string; alt: string };
  label: string;
}

export interface WLV5MadeHereProps {
  headline: string;
  body: string;
  /** Small label above the map on the left (Figma 8618:726) */
  networkLabel: string;
  /** Small label above the map on the right with dot (Figma 8618:725) */
  networkValue: string;
  mapImage: { src: string; alt: string };
  /** 3 credential pills shown in the bottom row of the card (Figma
   *  8618:729/733/737). Each has an icon + uppercase label. */
  credentials?: ReadonlyArray<WLV5MadeHereCredential>;
  /** 4 feature checks shown below the card (Figma 8618:743 row).
   *  Each has a green check-circle + body text. */
  features?: ReadonlyArray<string>;
  /** Icon used for the feature checkmarks (Figma 8618:745). */
  featureCheckIcon?: { src: string; alt: string };
}

/**
 * "Made here. Trusted here." — Figma 8618:719 mobile flow.
 *
 * Structure:
 *   1. Heading + body
 *   2. White card containing US map + Pharmacy Network/Active in 46 States
 *      labels + 3 credential pills (503A LICENSED, FDA-REGISTERED, USP <797>)
 *   3. 4 feature check rows below the card
 */
export default function WLV5MadeHere({
  headline,
  body,
  networkLabel,
  networkValue,
  mapImage,
  credentials,
  features,
  featureCheckIcon,
}: WLV5MadeHereProps) {
  return (
    <section className={styles["wlv5__madehere"]}>
      <div className={styles["wlv5__madehere-inner"]}>
        <div className={styles["wlv5__madehere-header"]}>
          <h2 className={styles["wlv5__madehere-headline"]}>{headline}</h2>
          <p className={styles["wlv5__madehere-body"]}>{body}</p>
        </div>

        <div className={styles["wlv5__madehere-card"]}>
          <div className={styles["wlv5__madehere-card-labels"]}>
            <span className={styles["wlv5__madehere-network-label"]}>
              {networkLabel}
            </span>
            <span className={styles["wlv5__madehere-network-value"]}>
              <span
                className={styles["wlv5__madehere-network-dot"]}
                aria-hidden="true"
              />
              {networkValue}
            </span>
          </div>

          <div className={styles["wlv5__madehere-map"]}>
            <Image
              src={mapImage.src}
              alt={mapImage.alt}
              width={387}
              height={205}
              sizes="(max-width: 767px) 100vw, 720px"
            />
          </div>

          {credentials && credentials.length > 0 && (
            <ul className={styles["wlv5__madehere-credentials"]}>
              {credentials.map((c) => (
                <li
                  key={c.label}
                  className={styles["wlv5__madehere-credential"]}
                >
                  <span className={styles["wlv5__madehere-credential-icon"]}>
                    <Image src={c.icon.src} alt="" width={18} height={18} />
                  </span>
                  <span className={styles["wlv5__madehere-credential-label"]}>
                    {c.label}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {features && features.length > 0 && (
          <ul className={styles["wlv5__madehere-features"]}>
            {features.map((f) => (
              <li key={f} className={styles["wlv5__madehere-feature"]}>
                <span className={styles["wlv5__madehere-feature-icon"]}>
                  <Image
                    src={
                      featureCheckIcon?.src ?? "/wlv5/icon-checkmark-circle.svg"
                    }
                    alt=""
                    width={20}
                    height={20}
                  />
                </span>
                <span className={styles["wlv5__madehere-feature-label"]}>
                  {f}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
