import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5TestimonialProps {
  /** Hero photo with progress badges baked in (Figma export) */
  image: { src: string; alt: string };
  /** Customer quote */
  quote: string;
  /** Customer name */
  attribution: string;
  /** Disclaimer line ("Individual results may vary") */
  disclaimer?: string;
}

/**
 * Customer testimonial — Figma mobile flow between Check Eligibility CTA
 * and Insurance Check. Photo of customer w/ progress badge overlays
 * (Visible results in 2-4 weeks calendar + Weight Loss Progress 72%),
 * followed by a quote and attribution.
 */
export default function WLV5Testimonial({
  image,
  quote,
  attribution,
  disclaimer,
}: WLV5TestimonialProps) {
  return (
    <section className={styles["wlv5__testimonial"]}>
      <div className={styles["wlv5__testimonial-photo"]}>
        <Image
          src={image.src}
          alt={image.alt}
          width={656}
          height={720}
          sizes="(max-width: 768px) 100vw, 560px"
          priority={false}
        />
      </div>
      <blockquote className={styles["wlv5__testimonial-quote"]}>
        “{quote}”
      </blockquote>
      <p className={styles["wlv5__testimonial-attr"]}>— {attribution}</p>
      {disclaimer && (
        <p className={styles["wlv5__testimonial-disclaimer"]}>{disclaimer}</p>
      )}
    </section>
  );
}
