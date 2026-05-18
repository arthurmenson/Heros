import styles from "@/app/weight-loss-v5/styles.module.scss";

export type WLV5TrustMarqueeLogo = {
  /** Text shown */
  label: string;
  /** Font key — "serif" uses DM Serif Display; default is Rethink Sans */
  font?: "serif" | "default";
  /** Font weight key — "bold" | "medium" — default "bold" */
  weight?: "bold" | "medium";
  /** Pixel size override (Rethink Sans renders these at different sizes per Figma) */
  sizePx?: number;
  /** Tracking in px (letter-spacing). Positive uppercase logos, negative for WebMD */
  trackingPx?: number;
};

export interface WLV5TrustMarqueeProps {
  /** Eyebrow line above the marquee (rendered on 2 lines per Figma) */
  headline: { line1: string; line2: string };
  /** Logo strings — rendered as text, looped twice for seamless marquee.
   *  Accepts readonly arrays so `as const` fixtures pass straight through. */
  logos: ReadonlyArray<Readonly<WLV5TrustMarqueeLogo>>;
}

/**
 * Mobile-only Trust Marquee — Figma 8729:214 (WLV5-V6-TRUST-MARQUEE).
 *
 * Cream-background band with a 2-line eyebrow ("Backed by clinical guidance.
 * Built for real life.") in Fraunces SemiBold 20px, and a horizontally
 * scrolling marquee of 7 press-mention "logos" rendered as text in their
 * respective brand fonts.
 *
 * The marquee uses CSS-only infinite scroll: the logo row is rendered twice
 * (via prop or hardcoded in fixture) and the parent track translates by
 * -50% on a loop. Fades on left and right give the illusion of edge
 * fade-out.
 *
 * Renders only on <768px via .wlv5__mobile-only. Mounted in page.tsx
 * between Hero and TrustStrip.
 */
export default function WLV5TrustMarquee({
  headline,
  logos,
}: WLV5TrustMarqueeProps) {
  // Duplicate the logos so the CSS marquee can translate -50% and look
  // seamless. Editors only manage the unique list; the loop is automatic.
  const looped = [...logos, ...logos];

  return (
    <section
      className={`${styles.wlv5__trust_marquee} ${styles["wlv5__mobile-only"]}`}
      aria-label="Press mentions"
    >
      <div className={styles["wlv5__trust_marquee-eyebrow"]}>
        <p>{headline.line1}</p>
        <p>{headline.line2}</p>
      </div>

      <div className={styles["wlv5__trust_marquee-track-clip"]}>
        <div className={styles["wlv5__trust_marquee-track"]}>
          {looped.map((l, i) => (
            <span
              key={`${l.label}-${i}`}
              className={`${styles["wlv5__trust_marquee-logo"]} ${
                l.font === "serif"
                  ? styles["wlv5__trust_marquee-logo--serif"]
                  : ""
              } ${
                l.weight === "medium"
                  ? styles["wlv5__trust_marquee-logo--medium"]
                  : ""
              }`}
              style={{
                fontSize: l.sizePx ? `${l.sizePx}px` : undefined,
                letterSpacing:
                  typeof l.trackingPx === "number"
                    ? `${l.trackingPx}px`
                    : undefined,
              }}
              aria-hidden={i >= logos.length ? "true" : undefined}
            >
              {l.label}
            </span>
          ))}
        </div>
        <div className={styles["wlv5__trust_marquee-fade-left"]} aria-hidden />
        <div className={styles["wlv5__trust_marquee-fade-right"]} aria-hidden />
      </div>
    </section>
  );
}
