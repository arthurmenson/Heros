import { StrapiImage } from "./StrapiImage";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { Image as ImageType } from "@/types";

export interface WLV4MapProps {
  tag?: string;
  title?: string;
  description?: string;
  active?: string;
  map?: ImageType | null;
  features?: Array<{ id: number; title: string; image?: ImageType }>;
  footer_features?: Array<{ id: number; content: string }>;
}

export default function WLV4Map({
  tag,
  title,
  description,
  active,
  map,
  features,
  footer_features,
}: WLV4MapProps) {
  return (
    <section className={styles.wlv4__map}>
      <div className={styles["wlv4__map-content"]}>
        {tag && (
          <div className={styles["wlv4__map-badge"]}>
            {tag}
          </div>
        )}

        {title && (
          <h2 
            className={styles["wlv4__map-headline"]} 
            dangerouslySetInnerHTML={{ __html: title }} 
          />
        )}

        {description && (
          <div
            className={styles["wlv4__map-subtext"]}
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}

        <div className={styles["wlv4__map-card"]}>
          <div className={styles["wlv4__map-card-header"]}>
            <div className={styles["wlv4__map-card-title"]}>
              PHARMACY NETWORK
            </div>
            {active && (
              <div className={styles["wlv4__map-card-active"]}>
                {active}
              </div>
            )}
          </div>

          {map && (
            <div className={styles["wlv4__map-card-map"]}>
              <StrapiImage {...map} width={860} height={420} />
            </div>
          )}

          {features && features.length > 0 && (
            <ul className={styles["wlv4__map-features"]}>
              {features.map((f) => (
                <li key={f.id} className={styles["wlv4__map-feature-item"]}>
                  {f.image && (
                    <div className={styles["wlv4__map-feature-icon"]}>
                      <StrapiImage {...f.image} width={32} height={32} />
                    </div>
                  )}
                  <div className={styles["wlv4__map-feature-title"]}>{f.title}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {footer_features && footer_features.length > 0 && (
          <div className={styles["wlv4__map-footer"]}>
            <ul className={styles["wlv4__map-footer-list"]}>
              {footer_features.map((item) => (
                <li key={item.id} className={styles["wlv4__map-footer-item"]}>
                  <div className={styles["wlv4__map-footer-icon"]}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="12" fill="#FF6B4A" />
                      <path d="M7.5 12.5l2.5 2.5L16.5 8.5" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: item.content }} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
