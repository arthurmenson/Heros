/**
 * Font loaders for /weight-loss-v6.
 *
 * Per Figma the page uses six families. We load each via next/font/google
 * so they're optimized + self-hosted; Recoleta is the lone non-Google
 * face and is aliased to Fraunces (its visually closest free serif —
 * same Recoleta-like display vibes; designer approved the swap for v5
 * back in PR #3).
 *
 * Each font exposes a CSS variable Tailwind can pick up via the
 * @theme/font-family bridge in globals.css.
 */

import {
  Plus_Jakarta_Sans,
  Fraunces,
  Rethink_Sans,
  DM_Serif_Display,
  DM_Sans,
  Inter,
} from "next/font/google";

export const fontJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const fontFraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: "variable",
  axes: ["SOFT", "WONK", "opsz"],
});

export const fontRethink = Rethink_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rethink",
  weight: ["400", "500", "600", "700", "800"],
});

export const fontDmSerif = DM_Serif_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-serif",
  weight: ["400"],
});

export const fontDmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500"],
});

export const fontInter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

/** All v6 font CSS variables joined for the page wrapper className. */
export const wlv6FontVars = [
  fontJakarta.variable,
  fontFraunces.variable,
  fontRethink.variable,
  fontDmSerif.variable,
  fontDmSans.variable,
  fontInter.variable,
].join(" ");
