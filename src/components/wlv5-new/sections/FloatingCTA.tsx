"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export type FloatingCTAProps = {
  /** Show the bar once the viewport has scrolled past this Y in pixels. */
  showAfterPx?: number;
  /** Hide when the user is within this many px of the footer bottom. */
  hideNearFooterPx?: number;
  /** Tiny price prefix on the left ("From $149/mo") */
  pricePrefix: string;
  /** CTA pill on the right */
  cta: { label: string; href: string };
  /** Optional aria-label for the dismiss button */
  dismissLabel?: string;
};

/**
 * FloatingCTA — sticky bottom action bar. Visible once the user has
 * scrolled past `showAfterPx`; hides when near the footer.
 *
 * Slides up from the bottom with Framer Motion. Dismissable per session
 * (stored in sessionStorage so it doesn't follow across new visits).
 */
export default function FloatingCTA({
  showAfterPx = 600,
  hideNearFooterPx = 400,
  pricePrefix,
  cta,
  dismissLabel = "Dismiss",
}: FloatingCTAProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("wlv6-floating-cta-dismissed") === "1") {
      setDismissed(true);
      return;
    }
    // Cache layout reads — scrollHeight/innerHeight only change on resize,
    // not on scroll. Reading them per scroll event forces layout recalc and
    // is a measurable iOS scroll-jank source.
    let docHeight = document.documentElement.scrollHeight;
    let wHeight = window.innerHeight;
    let ticking = false;
    const measure = () => {
      docHeight = document.documentElement.scrollHeight;
      wHeight = window.innerHeight;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      // Batch the state update to the next animation frame so we never
      // run more than 60 visibility checks per second, regardless of how
      // frequently the browser fires scroll events.
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const nearFooter = docHeight - (y + wHeight) < hideNearFooterPx;
        setVisible(y > showAfterPx && !nearFooter);
        ticking = false;
      });
    };
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [showAfterPx, hideNearFooterPx]);

  const dismiss = () => {
    sessionStorage.setItem("wlv6-floating-cta-dismissed", "1");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        // NOTE: `backdrop-blur` intentionally removed from the className
        // below. `backdrop-filter: blur()` on a fixed element forces
        // per-frame re-composite of the blurred region on iOS Safari and
        // was a measurable scroll-jank source. Background was already 95%
        // opaque — fully opaque white loses nothing visually.
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          data-section="floating-cta"
          className="fixed right-3 bottom-3 left-3 z-50 mx-auto flex max-w-[400px] items-center gap-3 rounded-full border border-heros-border-soft bg-white px-3 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.18)] md:right-6 md:bottom-6 md:left-auto md:max-w-[440px]"
        >
          <span className="ml-2 font-rethink text-sm font-semibold text-heros-body">
            {pricePrefix}
          </span>
          <Link
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex h-10 items-center justify-center rounded-full bg-heros-charcoal px-5 font-rethink text-sm font-bold text-white"
          >
            {cta.label}
          </Link>
          <button
            type="button"
            onClick={dismiss}
            aria-label={dismissLabel}
            className="flex h-8 w-8 items-center justify-center rounded-full text-heros-muted hover:bg-heros-bg-tinted"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
