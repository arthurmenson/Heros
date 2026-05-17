import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

// ---------------------------------------------------------------------------
// Shape — desktop fields kept verbatim; mobile is its own optional sub-shape
// matching the revised Figma node 8200:271 / 8618:160 (Plus Jakarta Sans +
// gradient-text price + 3 check-circle bullets, no eyebrow/subtext/rating).
// ---------------------------------------------------------------------------

export interface WLV5HeroProps {
  // === Desktop tree ===
  eyebrowPrice: string;
  eyebrowMeta: string;
  headline: string;
  subtext: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  rating?: { stars: number; summary: string };
  trust?: { icon: string; label: string }[];
  image: { src: string; alt: string };

  // === Mobile tree (revised Figma 8618:160). Optional — if omitted, mobile
  //     falls back to the desktop tree via CSS-managed visibility. ===
  mobile?: {
    /** Two-color headline. Leading word renders in the accent tan, trailing
     *  picks up the body color. */
    headline: { leading: string; trailing: string };
    /** Inline price callout: "From $149/Month" with the numeric in a brown
     *  gradient text fill per Figma 8618:168. */
    price: { prefix: string; amount: string; suffix: string };
    /** 3 feature bullets — each renders with the project's check-circle SVG
     *  unless overridden per item. */
    bullets: { icon?: string; label: string }[];
    /** Mobile-specific hero photo. The Figma mobile design uses a different
     *  product shot (vial + pen, horizontal composition) than desktop. If
     *  omitted, mobile falls back to the desktop image. */
    image?: { src: string; alt: string };
  };
}

/**
 * WLV5 Hero — Figma desktop node 8585:163 + revised mobile node 8618:160.
 *
 * Renders TWO distinct content trees (desktop + mobile), each wrapped in the
 * project's `.wlv5__desktop-only` / `.wlv5__mobile-only` visibility utility.
 * The breakpoint swap is pure CSS — no JS viewport detection, SSR-friendly.
 *
 * Rationale (per design system architect brief): mobile and desktop have
 * different display fonts (Plus Jakarta Sans vs. Fraunces), different
 * content (bullets vs. subtext), and different CTA hierarchy. Two trees is
 * cleaner than @media-query overrides on a single tree.
 */
export default function WLV5Hero(props: WLV5HeroProps) {
  return (
    <>
      <DesktopHero {...props} />
      {props.mobile && (
        <MobileHero
          headline={props.mobile.headline}
          price={props.mobile.price}
          bullets={props.mobile.bullets}
          primaryCta={props.primaryCta}
          // Mobile uses its own image asset when provided; falls back to the
          // desktop image so a missing mobile.image doesn't break the tree.
          image={props.mobile.image ?? props.image}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Desktop tree — Figma 8585:163. Side-by-side split: text-left, image-right.
// ---------------------------------------------------------------------------
function DesktopHero({
  eyebrowPrice,
  eyebrowMeta,
  headline,
  subtext,
  primaryCta,
  secondaryCta,
  rating,
  trust,
  image,
}: Omit<WLV5HeroProps, "mobile">) {
  return (
    <section
      className={`${styles.wlv5__hero} ${styles["wlv5__desktop-only"]}`}
      data-variant="desktop"
    >
      <div className={styles["wlv5__hero-content"]}>
        <div className={styles["wlv5__hero-eyebrow"]}>
          <span className={styles["wlv5__hero-eyebrow-price"]}>
            {eyebrowPrice}
          </span>
          <span className={styles["wlv5__hero-eyebrow-meta"]}>
            {eyebrowMeta}
          </span>
        </div>

        <h1 className={styles["wlv5__hero-headline"]}>{headline}</h1>

        <p className={styles["wlv5__hero-subtext"]}>{subtext}</p>

        <div className={styles["wlv5__hero-ctas"]}>
          <Link
            href={primaryCta.href}
            rel="noopener noreferrer"
            className={`${styles["wlv5__hero-cta"]} ${styles["wlv5__hero-cta--primary"]}`}
          >
            {primaryCta.label}
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              rel="noopener noreferrer"
              className={`${styles["wlv5__hero-cta"]} ${styles["wlv5__hero-cta--secondary"]}`}
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>

        {rating && (
          <div className={styles["wlv5__hero-rating"]}>
            <span
              className={styles["wlv5__hero-rating-stars"]}
              aria-label={`${rating.stars} out of 5 stars`}
            >
              {"★".repeat(rating.stars)}
            </span>
            <span className={styles["wlv5__hero-rating-summary"]}>
              {rating.summary}
            </span>
          </div>
        )}

        {trust && trust.length > 0 && (
          <ul className={styles["wlv5__hero-trust"]}>
            {trust.map((t) => (
              <li key={t.label} className={styles["wlv5__hero-trust-item"]}>
                <span className={styles["wlv5__hero-trust-icon"]}>
                  <Image src={t.icon} alt="" width={20} height={20} />
                </span>
                <span className={styles["wlv5__hero-trust-label"]}>
                  {t.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles["wlv5__hero-image"]}>
        <Image
          src={image.src}
          alt={image.alt}
          width={600}
          height={760}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 42vw, 540px"
          className={styles["wlv5__hero-image-img"]}
        />
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Mobile tree — revised Figma 8618:160.
// Stacked: image, then two-color headline, gradient price, 3 bullets, CTA,
// trust pills.
// ---------------------------------------------------------------------------
const DEFAULT_CHECK_ICON = "/wlv5/check-circle.svg";

function MobileHero({
  headline,
  price,
  bullets,
  primaryCta,
  image,
}: NonNullable<WLV5HeroProps["mobile"]> & {
  primaryCta: WLV5HeroProps["primaryCta"];
  image: WLV5HeroProps["image"];
}) {
  return (
    <section
      className={`${styles["wlv5__hero-m"]} ${styles["wlv5__mobile-only"]}`}
      data-variant="mobile"
    >
      {/* Headline + price are grouped in Figma frame 8618:164 (gap 14px).
          Bullets sit as a sibling block 8px below the price row. */}
      <div className={styles["wlv5__hero-m-headblock"]}>
        <h1 className={styles["wlv5__hero-m-headline"]}>
          <span className={styles["wlv5__hero-m-headline-leading"]}>
            {headline.leading}
          </span>
          <span className={styles["wlv5__hero-m-headline-trailing"]}>
            {headline.trailing}
          </span>
        </h1>

        <div className={styles["wlv5__hero-m-price"]}>
          <span className={styles["wlv5__hero-m-price-prefix"]}>
            {price.prefix}
          </span>
          <span className={styles["wlv5__hero-m-price-amount"]}>
            {price.amount}
          </span>
          <span className={styles["wlv5__hero-m-price-suffix"]}>
            {price.suffix}
          </span>
        </div>
      </div>

      <ul className={styles["wlv5__hero-m-bullets"]}>
        {bullets.map((b) => (
          <li key={b.label} className={styles["wlv5__hero-m-bullet"]}>
            <span
              className={styles["wlv5__hero-m-bullet-icon"]}
              aria-hidden="true"
            >
              <Image
                src={b.icon ?? DEFAULT_CHECK_ICON}
                alt=""
                width={24}
                height={24}
              />
            </span>
            <span className={styles["wlv5__hero-m-bullet-label"]}>
              {b.label}
            </span>
          </li>
        ))}
      </ul>

      <div className={styles["wlv5__hero-m-image"]}>
        <Image
          src={image.src}
          alt={image.alt}
          width={500}
          height={500}
          priority
          sizes="(max-width: 767px) 100vw, 0px"
          className={styles["wlv5__hero-m-image-img"]}
        />
      </div>

      <Link
        href={primaryCta.href}
        rel="noopener noreferrer"
        className={styles["wlv5__hero-m-cta"]}
      >
        {primaryCta.label}
      </Link>

      {/* Trust pills are not rendered inline in mobile Hero — the Figma
          mobile flow uses a separate full-bleed trust strip (WLV5TrustStrip)
          mounted by page.tsx below the hero photo. `trust` prop is consumed
          by DesktopHero only. */}
    </section>
  );
}
