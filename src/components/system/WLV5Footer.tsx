import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5FooterProps {
  badges: {
    legitScript: { src: string; alt: string };
    madeInUsa: { src: string; alt: string };
  };
  disclaimer: string;
  supportLinks: { label: string; href: string }[];
  contactEmail: string;
  social: { facebook?: string; instagram?: string; linkedin?: string };
  copyright: string;
  /** Big display wordmark text at the very bottom — typically "heros." */
  displayWordmark?: string;
}

/**
 * WLV5 Footer — Figma mobile + desktop. Dark navy band w/ rounded top
 * corners, trust badges row, compounded-medication disclaimer, support +
 * contacts columns, social icons, copyright line, and a large "heros."
 * display wordmark anchoring the bottom.
 */
export default function WLV5Footer({
  badges,
  disclaimer,
  supportLinks,
  contactEmail,
  social,
  copyright,
  displayWordmark = "heros.",
}: WLV5FooterProps) {
  return (
    <footer className={styles["wlv5__footer"]}>
      <div className={styles["wlv5__footer-inner"]}>
        {/* Trust badges row */}
        <div className={styles["wlv5__footer-badges"]}>
          <div className={styles["wlv5__footer-badge"]}>
            <Image
              src={badges.legitScript.src}
              alt={badges.legitScript.alt}
              width={100}
              height={108}
              sizes="(max-width: 768px) 100px, 110px"
            />
          </div>
          <div className={styles["wlv5__footer-badge"]}>
            <Image
              src={badges.madeInUsa.src}
              alt={badges.madeInUsa.alt}
              width={142}
              height={140}
              sizes="(max-width: 768px) 110px, 130px"
            />
          </div>
        </div>

        {/* Disclaimer */}
        <p className={styles["wlv5__footer-disclaimer"]}>{disclaimer}</p>

        {/* Support + Contacts columns */}
        <div className={styles["wlv5__footer-columns"]}>
          <div className={styles["wlv5__footer-col"]}>
            <h3 className={styles["wlv5__footer-col-title"]}>Support</h3>
            <ul className={styles["wlv5__footer-col-list"]}>
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={styles["wlv5__footer-link"]}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles["wlv5__footer-col"]}>
            <h3 className={styles["wlv5__footer-col-title"]}>Contacts</h3>
            <Link
              href={`mailto:${contactEmail}`}
              className={styles["wlv5__footer-link"]}
            >
              {contactEmail}
            </Link>

            <ul className={styles["wlv5__footer-social"]}>
              {social.facebook && (
                <li>
                  <Link
                    href={social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className={styles["wlv5__footer-social-link"]}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z"/>
                    </svg>
                  </Link>
                </li>
              )}
              {social.instagram && (
                <li>
                  <Link
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className={styles["wlv5__footer-social-link"]}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </Link>
                </li>
              )}
              {social.linkedin && (
                <li>
                  <Link
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={styles["wlv5__footer-social-link"]}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.55V9h3.569v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.728v20.544C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.272V1.728C24 .774 23.2 0 22.222 0Z"/>
                    </svg>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Divider line above copyright (Figma 8200:329) */}
        <hr className={styles["wlv5__footer-divider"]} aria-hidden="true" />

        {/* Copyright */}
        <p className={styles["wlv5__footer-copyright"]}>{copyright}</p>
      </div>

      {/* Big "heros." wordmark anchoring the bottom — Figma 8200:329;348:2594
          uses an exported SVG asset rather than a text glyph. */}
      <div className={styles["wlv5__footer-wordmark"]} aria-hidden="true">
        <Image
          src="/wlv5/footer-logo.svg"
          alt=""
          width={295}
          height={86}
          sizes="(max-width: 767px) 95vw, 720px"
        />
      </div>
    </footer>
  );
}
