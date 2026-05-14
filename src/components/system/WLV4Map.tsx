"use client";

import { StrapiImage } from "./StrapiImage";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { Image as ImageType } from "@/types";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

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
        {tag && <motion.div variants={headerItem} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__map-badge"]}>{tag}</motion.div>}

        {title && <motion.h2 variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__map-headline"]} dangerouslySetInnerHTML={{ __html: title }} />}

        {description && <motion.div variants={headerItem} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__map-subtext"]} dangerouslySetInnerHTML={{ __html: description }} />}

        <div className={styles["wlv4__map-card"]}>
          <div className={styles["wlv4__map-card-header"]}>
            <div className={styles["wlv4__map-card-title"]}>PHARMACY NETWORK</div>
            {active && <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__map-card-active"]}>{active}</motion.div>}
          </div>

          {map && (
            <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__map-card-map"]}>
              <StrapiImage {...map} width={860} height={420} />
            </motion.div>
          )}

          {features && features.length > 0 && (
            <motion.ul className={styles["wlv4__map-features"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              {features.map((f) => (
                <motion.li key={f.id} variants={fadePop} className={styles["wlv4__map-feature-item"]}>
                  {f.image && (
                    <div className={styles["wlv4__map-feature-icon"]}><StrapiImage {...f.image} width={32} height={32} /></div>
                  )}
                  <div className={styles["wlv4__map-feature-title"]}>{f.title}</div>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>

        {footer_features && footer_features.length > 0 && (
          <motion.div className={styles["wlv4__map-footer"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <ul className={styles["wlv4__map-footer-list"]}>
              {footer_features.map((item) => (
                <motion.li key={item.id} variants={fadePop} className={styles["wlv4__map-footer-item"]}>
                  <div className={styles["wlv4__map-footer-icon"]}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="12" fill="#FF6B4A" />
                      <path d="M7.5 12.5l2.5 2.5L16.5 8.5" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: item.content }} />
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}
