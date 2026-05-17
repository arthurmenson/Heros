import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface CustomerSaysCard {
  /** Single letter shown in the cream circle (e.g., "H", "M", "P"). */
  initial: string;
  /** Optional bg color for the initial circle (Figma rotates between
   *  #f4e8da / #fbf4ea / #f7efe6). Defaults to #f4e8da if omitted. */
  initialBg?: string;
  /** Optional headshot overlaying the initial circle. Only some cards
   *  have a photo (e.g., Harriet M.); others rely on the initial alone. */
  photo?: { src: string; alt: string };
  /** Bold name (Figma 8767:168 — Rethink Sans Bold 13px #0a0a0a). */
  name: string;
  /** Meta line: "City, ST · X lbs · X months" (Figma 8767:169). */
  meta: string;
  /** Star rating, 1–5. Renders as filled ★ glyphs in coral #b96a45. */
  rating: number;
  /** Customer quote (Figma 8767:171 — Rethink Sans Regular 12px #49423c). */
  quote: string;
}

export interface WLV5CustomerSaysProps {
  heading: string;
  cards: ReadonlyArray<CustomerSaysCard>;
}

/**
 * "What Customer Says" — Figma 8200:281 (mobile y=5392).
 *
 * Horizontal-scroll testimonial row. Each card has:
 *   • Initial circle (cream bg, dark letter) — optional headshot photo overlays
 *   • Name + meta (city · lbs · months) — Bold name, regular meta in #7d7168
 *   • 5-star rating in coral
 *   • Quote in #49423c body color
 *
 * Card spec (Figma 8767:163):
 *   bg #fff, border 1px #eae2d8, rounded 16px, padding 18px 20px,
 *   gap 14px between rows, width 240px on mobile.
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
            {/* Head row: initial circle (+ optional photo overlay) + author */}
            <div className={styles["wlv5__customer-says-card-head"]}>
              <div
                className={styles["wlv5__customer-says-card-initial"]}
                style={c.initialBg ? { background: c.initialBg } : undefined}
                aria-hidden="true"
              >
                <span
                  className={styles["wlv5__customer-says-card-initial-letter"]}
                >
                  {c.initial}
                </span>
                {c.photo && (
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    width={48}
                    height={48}
                    className={styles["wlv5__customer-says-card-photo"]}
                  />
                )}
              </div>
              <div className={styles["wlv5__customer-says-card-author"]}>
                <p className={styles["wlv5__customer-says-card-name"]}>
                  {c.name}
                </p>
                <p className={styles["wlv5__customer-says-card-meta"]}>
                  {c.meta}
                </p>
              </div>
            </div>

            {/* 5-star rating */}
            <p
              className={styles["wlv5__customer-says-card-rating"]}
              aria-label={`${c.rating} out of 5 stars`}
            >
              {"★".repeat(Math.max(0, Math.min(5, c.rating)))}
            </p>

            {/* Quote */}
            <blockquote className={styles["wlv5__customer-says-card-quote"]}>
              {c.quote}
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
