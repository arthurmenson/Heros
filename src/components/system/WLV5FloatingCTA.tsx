"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

export interface WLV5FloatingCTAProps {
  /** Show after the user has scrolled past this many pixels. Default 480. */
  showAfterPx?: number;
  /** Hide when the user is within this many pixels of the page bottom (avoids
   *  overlapping the final CTA banner / footer). Default 240. */
  hideNearFooterPx?: number;
  /** Optional short price callout shown to the left of the CTA on desktop. */
  pricePrefix?: string;
  /** The CTA pill itself. */
  cta: { label: string; href: string };
  /** Optional aria-label override for the dismiss button. */
  dismissLabel?: string;
}

/**
 * WLV5 Floating CTA — sticky bottom action bar that reveals after the hero
 * leaves the viewport and hides as the user approaches the footer. Not part
 * of the Figma frames directly; added per CRO recommendation (long-scroll
 * page needs a persistent conversion path on mobile especially).
 *
 * Design notes:
 *  - Pure client component, scroll listener throttled via passive flag
 *  - Translucent white + backdrop-blur — content stays readable behind
 *  - Respects iOS safe-area-inset-bottom via padding-bottom
 *  - Session-dismissible — once user closes it, won't reappear this page-view
 *  - Hidden on the print stylesheet (irrelevant in print)
 */
export default function WLV5FloatingCTA({
  showAfterPx = 480,
  hideNearFooterPx = 240,
  pricePrefix,
  cta,
  dismissLabel = "Dismiss",
}: WLV5FloatingCTAProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) {
      setVisible(false);
      return;
    }
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      const max = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const nearBottom = y > max - hideNearFooterPx;
      setVisible(y > showAfterPx && !nearBottom);
      frame = 0;
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [showAfterPx, hideNearFooterPx, dismissed]);

  return (
    <div
      role="region"
      aria-label="Get started"
      aria-hidden={!visible}
      className={`${styles["wlv5__floating-cta"]} ${
        visible ? styles["wlv5__floating-cta--visible"] : ""
      }`}
    >
      <div className={styles["wlv5__floating-cta-inner"]}>
        {pricePrefix && (
          <div className={styles["wlv5__floating-cta-price"]}>
            {pricePrefix}
          </div>
        )}
        <Link
          href={cta.href}
          rel="noopener noreferrer"
          className={styles["wlv5__floating-cta-btn"]}
        >
          {cta.label}
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={dismissLabel}
          className={styles["wlv5__floating-cta-dismiss"]}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
