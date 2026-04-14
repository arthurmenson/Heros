import { StrapiImage } from "./StrapiImage";
import { Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v2/styles.module.scss";

export interface WLV2GLP1BenefitsProps {
  heading?: string;
  description?: string;
  image?: ImageType;
  outlineText?: string;
  benefits?: { content: string }[];
}

export default function WLV2GLP1Benefits({
  heading,
  description,
  image,
  outlineText,
  benefits,
}: WLV2GLP1BenefitsProps) {
  return (
    <section className={styles["wlv2__glp1"]}>
      <div className={styles["wlv2__glp1-header"]}>
        <h2 className={styles["wlv2__glp1-heading"]}>{heading}</h2>
        <div className={styles["wlv2__glp1-description"]}>{description}</div>
      </div>

      <div className={styles["wlv2__glp1-content"]}>
        <div className={styles["wlv2__glp1-image"]}>
          {image && <StrapiImage {...image} width={500} height={720} />}
          {outlineText && (
            <div className={styles["wlv2__glp1-outline"]}>{outlineText}</div>
          )}
          <div className={styles["wlv2__glp1-callouts"]}>
            {benefits?.map((benefit, idx) => (
              <div key={idx} className={styles["wlv2__glp1-callout"]}>
                <div className={styles["wlv2__glp1-callout-icon-container"]}>
                  <svg
                    className={styles["wlv2__glp1-callout-point"]}
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      width="23.8359"
                      height="23.8359"
                      rx="11.9179"
                      transform="matrix(-0.255781 -0.966735 -0.966735 0.255781 29.1397 23.043)"
                      fill="#32231D"
                    />
                    <circle
                      cx="7.44871"
                      cy="7.44871"
                      r="7.44871"
                      transform="matrix(-0.255781 -0.966735 -0.966735 0.255781 23.676 19.8655)"
                      fill="url(#paint0_linear_630_174)"
                    />
                    <circle
                      cx="7.44871"
                      cy="7.44871"
                      r="7.44871"
                      transform="matrix(-0.255781 -0.966735 -0.966735 0.255781 23.676 19.8655)"
                      fill="url(#paint1_linear_630_174)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_630_174"
                        x1="7.44871"
                        y1="0"
                        x2="7.44871"
                        y2="14.8974"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#FFF7DA" />
                        <stop offset="1" stopColor="#FFFBEE" />
                      </linearGradient>
                      <linearGradient
                        id="paint1_linear_630_174"
                        x1="7.44871"
                        y1="0"
                        x2="7.44871"
                        y2="14.8974"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#FFF9EF" />
                        <stop offset="0.822115" stopColor="#EDD9B7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <svg
                    className={styles["wlv2__glp1-callout-line"]}
                    xmlns="http://www.w3.org/2000/svg"
                    width="88"
                    height="55"
                    viewBox="0 0 88 55"
                    fill="none"
                  >
                    <path
                      d="M87.0241 53.5552C72.3506 16.7165 50.4541 -11.5979 0.745075 6.20763"
                      stroke="#AD8D71"
                      strokeWidth="1.48974"
                      strokeLinecap="round"
                      strokeDasharray="4.47 4.47"
                    />
                  </svg>
                </div>
                <div className={styles["wlv2__glp1-callout-text"]}>
                  {benefit.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
