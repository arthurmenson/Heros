import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v4/styles.module.scss";

export interface WLV4PaymentInfoProps {
  title?: string;
  plan_title?: string;
  plan_monthly_price?: string;
  plan_total?: string;
  financing_title?: string;
  financing_icons?: ImageType[];
  comparison_title?: string;
  heros_price?: string;
  heros_description?: string;
  others_price?: string;
  others_description?: string;
  button?: ButtonLink;
}

export default function WLV4PaymentInfo({
  title,
  plan_title,
  plan_monthly_price,
  plan_total,
  financing_title,
  financing_icons,
  comparison_title,
  heros_price,
  heros_description,
  others_price,
  others_description,
  button,
}: WLV4PaymentInfoProps) {
  let className = "";
  let hovers = "";
  let innerClassname = "";

  className =
    "w-full flex items-center gap-2 text-black text-xs md:text-sm px-0.5 py-0.5 rounded-full transition-transform duration-325 bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]";
  hovers = "hover:-translate-y-0.5";
  innerClassname =
    "w-full bg-white rounded-full px-6 py-2 flex items-center justify-center";
  return (
    <section className={styles["wlv4__payment-info"]}>
      <h2 className={styles["wlv4__payment-info-title"]}>{title}</h2>
      <div className={styles["wlv4__payment-info-card"]}>
        <div className={styles["wlv4__payment-info-card-left"]}>
          {plan_title && (
            <div className={styles["wlv4__payment-info-plan-title"]}>
              {plan_title}
            </div>
          )}
        </div>

        <div className={styles["wlv4__payment-info-card-right"]}>
          {plan_monthly_price && (
            <div className={styles["wlv4__payment-info-price"]}>
              <span className={styles["wlv4__payment-info-price-amount"]}>
                {plan_monthly_price}
              </span>
              <span className={styles["wlv4__payment-info-price-per"]}>
                {" "}
                per month
              </span>
            </div>
          )}
          {plan_total && (
            <div className={styles["wlv4__payment-info-total"]}>
              Just <strong>{plan_total}</strong> total
            </div>
          )}
        </div>
      </div>

      {financing_title && (
        <div className={styles["wlv4__payment-info-financing-row"]}>
          <div className={styles["wlv4__payment-info-financing-title"]}>
            {financing_title}
          </div>
          <div className={styles["wlv4__payment-info-financing-icons"]}>
            {financing_icons?.map((icon) => (
              <div
                key={icon.id}
                className={styles["wlv4__payment-info-financing-icon"]}
              >
                <StrapiImage {...icon} width={28} height={28} />
              </div>
            ))}
          </div>
        </div>
      )}

      {comparison_title && (
        <h3 className={styles["wlv4__payment-info-comparison-title"]}>
          {comparison_title}
        </h3>
      )}

      <div className={styles["wlv4__payment-info-comparison-grid"]}>
        <div className={styles["wlv4__payment-info-comparison-card"]}>
          <div className={styles["wlv4__payment-info-comparison-card-header"]}>
            Heros
          </div>
          <div className={styles["wlv4__payment-info-comparison-card-price"]}>
            {heros_price}
            <span
              className={styles["wlv4__payment-info-comparison-card-price-per"]}
            >
              /month
            </span>
          </div>
          {heros_description && (
            <div
              className={styles["wlv4__payment-info-comparison-card-desc"]}
              dangerouslySetInnerHTML={{ __html: heros_description }}
            />
          )}
        </div>

        <div
          className={`${styles["wlv4__payment-info-comparison-card"]} ${styles["wlv4__payment-info-comparison-card--muted"]}`}
        >
          <div className={styles["wlv4__payment-info-comparison-card-header"]}>
            Others
          </div>
          <div
            className={styles["wlv4__payment-info-comparison-card-price-muted"]}
          >
            {others_price}
            <span
              className={styles["wlv4__payment-info-comparison-card-price-per"]}
            >
              /month
            </span>
          </div>
          {others_description && (
            <div
              className={styles["wlv4__payment-info-comparison-card-desc"]}
              dangerouslySetInnerHTML={{ __html: others_description }}
            />
          )}
        </div>
      </div>

      {button && (
        <div className={styles["wlv4__payment-info-cta-row"]}>
          <Link
            className={styles["wlv4__payment-info-cta"]}
            href={button.href}
            target={button.target ?? "_blank"}
            rel="noopener noreferrer"
          >
            <div className={styles["wlv4__payment-info-cta-bg"]}></div>
            <span className={styles["wlv4__payment-info-cta-text"]}>{button.text}</span>
          </Link>
        </div>
      )}
    </section>
  );
}
