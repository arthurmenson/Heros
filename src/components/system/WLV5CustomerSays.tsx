import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface CustomerSaysCard {
  image: { src: string; alt: string };
  name: string;
  quote: string;
}

export interface WLV5CustomerSaysProps {
  heading: string;
  cards: ReadonlyArray<CustomerSaysCard>;
}

/**
 * "What Customer Says" — Figma 8200:281 (mobile y=4889).
 *
 * Centered Recoleta heading + horizontal-scroll row of 4 testimonial
 * cards. Each card has a square photo on top + name + quote.
 */
export default function WLV5CustomerSays({
  heading,
  cards,
}: WLV5CustomerSaysProps) {
  return (
    <section className={styles["wlv5__customer-says"]}>
      <div className={styles["wlv5__customer-says-inner"]}>
        <h2 className={styles["wlv5__customer-says-heading"]}>{heading}</h2>
      </div>

      <ul
        className={styles["wlv5__customer-says-list"]}
        role="list"
        aria-label="Customer testimonials"
      >
        {cards.map((c, i) => (
          <li
            key={c.name + i}
            className={styles["wlv5__customer-says-card"]}
          >
            <div className={styles["wlv5__customer-says-card-photo"]}>
              <Image
                src={c.image.src}
                alt={c.image.alt}
                width={302}
                height={240}
                sizes="(max-width: 767px) 80vw, 302px"
              />
            </div>
            <div className={styles["wlv5__customer-says-card-text"]}>
              <p className={styles["wlv5__customer-says-card-name"]}>
                {c.name}
              </p>
              <blockquote
                className={styles["wlv5__customer-says-card-quote"]}
              >
                {c.quote}
              </blockquote>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
