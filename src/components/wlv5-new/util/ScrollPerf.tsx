"use client";

import { useEffect } from "react";

/**
 * Scroll performance helper for /weight-loss-v6.
 *
 * Adds a `data-scrolling` attribute to <html> while the user is actively
 * scrolling. globals.css uses this attribute to pause CSS animations and
 * suppress hover transitions during scroll, eliminating the most common
 * sources of scroll-jank on long landing pages (continuous marquee
 * animations, accidental hover repaints, etc.).
 *
 * Implementation:
 *   - Single passive scroll listener (no double-listener with FloatingCTA)
 *   - rAF-throttled so the DOM attribute mutation happens at most once
 *     per animation frame regardless of scroll event frequency
 *   - 120ms idle timeout before clearing the attribute (matches the
 *     observable "I just stopped scrolling" perception window)
 *
 * Note: passive listener (`{ passive: true }`) is critical — without it
 * the browser can't enable threaded scrolling on iOS Safari.
 */
export default function ScrollPerf() {
  useEffect(() => {
    const root = document.documentElement;
    let idleTimer: number | undefined;
    let scheduled = false;

    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        if (!root.hasAttribute("data-scrolling")) {
          root.setAttribute("data-scrolling", "");
        }
        if (idleTimer !== undefined) window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          root.removeAttribute("data-scrolling");
        }, 120);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer !== undefined) window.clearTimeout(idleTimer);
      root.removeAttribute("data-scrolling");
    };
  }, []);

  return null;
}
