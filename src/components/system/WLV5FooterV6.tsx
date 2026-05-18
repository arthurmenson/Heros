import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5FooterV6Props {
  /** SVG fill at the top of the card — the "heros." wordmark cutout (Figma 8782:301, 350×161) */
  wordmarkSvg: { src: string; alt: string };
  /** Decorative center image — Figma 8200:520 (~115×115, rotated -15deg in Figma) */
  centerImage: { src: string; alt: string };
  /** Decorative bottom image — Figma 8200:380 (100×108) */
  bottomImage?: { src: string; alt: string };
  /** Long disclaimer — Inter SemiBold 11px, color #f0f0f0 */
  disclaimer: string;
  /** Nav links — 3 items rendered as a vertical stack (Terms / Privacy / Medical disclaimer).
   *  Accepts readonly arrays so `as const` fixtures pass straight through. */
  navLinks: ReadonlyArray<{ readonly label: string; readonly href: string }>;
  /** "Contacts" heading + email below */
  contacts: {
    heading: string;
    email: string;
  };
  /** Bottom-of-card copyright line */
  copyright: string;
}

/**
 * Mobile-only V6 footer redesign — Figma 8782:298 (WLV5-V6-FOOTER-REDESIGN).
 *
 * Brown gradient card (#75483a → #512c21 with 20% black overlay), 20px
 * border-radius. Composition top-to-bottom:
 *   - Heros wordmark fill SVG (full width, ~161px tall, decorative cutout)
 *   - Decorative center seal (rotated -15deg)
 *   - Horizontal divider (top:120 in Figma — sits above the nav)
 *   - Nav links (Terms, Privacy, Medical disclaimer) as a vertical stack
 *   - Disclaimer paragraph
 *   - Decorative bottom image (heros wordmark print) — optional
 *   - Contacts section (heading + email)
 *   - Copyright at the very bottom
 *
 * Replaces the legacy WLV5Footer that's currently mounted on the page.
 * Per manifest, the old footer (8200:329) remains as desktop fallback;
 * this component is mobile-only via .wlv5__mobile-only.
 */
export default function WLV5FooterV6({
  wordmarkSvg,
  centerImage,
  bottomImage,
  disclaimer,
  navLinks,
  contacts,
  copyright,
}: WLV5FooterV6Props) {
  return (
    <footer
      className={`${styles.wlv5__footer_v6} ${styles["wlv5__mobile-only"]}`}
    >
      <div className={styles["wlv5__footer_v6-card"]}>
        {/* Decorative heros-wordmark cutout at top — Figma 8782:301 */}
        <div className={styles["wlv5__footer_v6-wordmark"]} aria-hidden>
          <Image
            src={wordmarkSvg.src}
            alt={wordmarkSvg.alt}
            width={350}
            height={161}
            priority={false}
          />
        </div>

        {/* Decorative center seal, rotated -15deg — Figma 8200:520 */}
        <div className={styles["wlv5__footer_v6-center-image"]} aria-hidden>
          <Image
            src={centerImage.src}
            alt={centerImage.alt}
            width={116}
            height={116}
          />
        </div>

        {/* Horizontal divider above nav */}
        <div className={styles["wlv5__footer_v6-divider"]} aria-hidden />

        {/* Nav — Terms / Privacy / Medical disclaimer */}
        <nav className={styles["wlv5__footer_v6-nav"]} aria-label="Footer">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Long disclaimer */}
        <p className={styles["wlv5__footer_v6-disclaimer"]}>{disclaimer}</p>

        {/* Optional bottom decorative image (Figma 8200:380) */}
        {bottomImage && (
          <div className={styles["wlv5__footer_v6-bottom-image"]} aria-hidden>
            <Image
              src={bottomImage.src}
              alt={bottomImage.alt}
              width={100}
              height={108}
            />
          </div>
        )}

        {/* Contacts */}
        <div className={styles["wlv5__footer_v6-contacts"]}>
          <p className={styles["wlv5__footer_v6-contacts-heading"]}>
            {contacts.heading}
          </p>
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
        </div>

        {/* Copyright */}
        <p className={styles["wlv5__footer_v6-copyright"]}>{copyright}</p>
      </div>
    </footer>
  );
}
