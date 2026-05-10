"use client";

import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import { ButtonLink, Image as ImageType } from "@/types";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { motion } from "framer-motion";
import { headerContainer, headerItem, stagger, fadePop } from "@/lib/motions";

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
          <motion.h1 variants={headerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={styles["wlv4__hero-headline"]}>
            <motion.span variants={headerItem}>{headline}</motion.span>
          </motion.h1>
        )}

        {subtext && (
          <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__hero-subtext"]} dangerouslySetInnerHTML={{ __html: subtext }} />
        )}

        {image && (
          <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__hero-mobile-image"]}>
            <StrapiImage {...image} width={600} height={480} />
          </motion.div>
        )}

        {button && (
          <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <Link className={styles["wlv4__hero-cta"]} href={button.href} target={button.target ?? "_blank"} rel="noopener noreferrer">
              {button.text}
            </Link>
          </motion.div>
        )}

        {features && features.length > 0 && (
          <motion.ul className={styles["wlv4__hero-features"]} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {features.map((item) => (
              <motion.li key={item.id} variants={fadePop} className={styles["wlv4__hero-features-item"]}>
                {item.image && (
                  <div className={styles["wlv4__hero-features-icon"]}>
                    <StrapiImage {...item.image} width={36} height={36} />
                  </div>
                )}
                <div className={styles["wlv4__hero-features-body"]}>
                  <div className={styles["wlv4__hero-features-title"]}>{item.title}</div>
                  {item.description && <div className={styles["wlv4__hero-features-description"]}>{item.description}</div>}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>

      {image && (
        <motion.div variants={fadePop} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className={styles["wlv4__hero-image"]}>
          <StrapiImage {...image} width={600} height={480} />
        </motion.div>
      )}
    </section>
  );
}
