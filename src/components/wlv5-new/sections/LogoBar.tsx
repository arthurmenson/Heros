"use client";

import Link from "next/link";

export type LogoBarProps = {
  /** The wordmark text to render — defaults to "heros." per Figma 8974:1815. */
  label?: string;
  /** Anchor href; defaults to "/" so the wordmark routes home. */
  href?: string;
};

/**
 * LogoBar — Figma desktop frame 8974:1814 (1440×91).
 *
 * A full-bleed bar with the "heros." wordmark centered at y=28, h=35
 * (text node 8974:1815, x=674 w=92 — centered on a 720 axis in a
 * 1440 canvas, so visually centered).
 *
 * Desktop-only: `hidden lg:block`. Mobile keeps the existing no-header
 * conversion-page-no-chrome design rule (per Figma mobile frame 8200:271).
 *
 * The wordmark renders as styled text in the body color rather than as an
 * SVG fill, matching the Figma text node (which is a real text layer at
 * 35px, not the decorative opacity-0.1 wordmark used in the footer).
 */
export default function LogoBar({
  label = "heros.",
  href = "/",
}: LogoBarProps) {
  return (
    <header
      data-section="logo-bar"
      data-figma-node="8974:1814"
      className="hidden lg:flex h-[91px] w-full items-center justify-center bg-white"
      aria-label="Heros — home"
    >
      <Link
        href={href}
        className="font-jakarta text-[28px] leading-none font-semibold tracking-[-0.84px] text-heros-body transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heros-caramel focus-visible:ring-offset-2 rounded-sm"
        aria-label="Heros home"
      >
        {label}
      </Link>
    </header>
  );
}
