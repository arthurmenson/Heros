"use client";

import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { motion } from "framer-motion";
import { stagger, fadePop } from "@/lib/motions";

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
          <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__banner-cta-thumb"]}>
            <StrapiImage {...image} width={300} height={400} />
          </motion.div>
        )}

        <div className={styles["wlv4__banner-cta-content-container"]}>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__banner-cta-content"]}>
            {icon && (
              <motion.div variants={fadePop} className={styles["wlv4__banner-cta-icon"]}>
                <StrapiImage {...icon} width={34} height={34} />
              </motion.div>
            )}

            <motion.div className={styles["wlv4__banner-cta-body"]} variants={fadePop}>
              {title && <div className={styles["wlv4__banner-cta-title"]}>{title}</div>}
              {description && <div className={styles["wlv4__banner-cta-description"]}>{description}</div>}
            </motion.div>
          </motion.div>

          {button && (
            <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <Link href={button.href} target={button.target ?? "_self"} rel="noopener noreferrer" className={styles["wlv4__banner-cta-button"]}>
                {button.text}
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
