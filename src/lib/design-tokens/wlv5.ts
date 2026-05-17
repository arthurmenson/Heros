/**
 * WLV5 design tokens — typed single source of truth for the new
 * /weight-loss-v5 landing system.
 *
 * Sources:
 *  - Figma file QgKSko54U1jzY84FtQlczC, desktop node 8585:163, mobile node
 *    8200:271 (revised)
 *  - Figma variables: Ebony, Oxford Blue, Wild Sand, Dark, Base Text 500
 *  - Literal hex values from layer styles where Figma variables weren't bound
 *
 * Usage:
 *  - SCSS modules read these via plain copies of the values (we don't have
 *    a SCSS-from-TS pipeline yet; refactor to Tailwind theme.extend will
 *    consume this file directly in Step 2-full).
 *  - Components reading inline styles (e.g., dynamic gradient text) import
 *    from this file directly.
 */

// ===========================================================================
// COLOR
// ===========================================================================
export const color = {
  // Brand fixed-ink + body
  ink: "#0a0a0a", // Primary heading / CTA fill — desktop headline color
  body: "#32231d", // Warm dark body — body copy + brand-anchored numerics
  muted: "#494949", // Secondary / meta text
  subdued: "#736e6b", // Tertiary / micro-meta
  borderSoft: "#e5e7eb", // Hairline dividers + card borders

  // Surfaces (Figma variables → Ebony, Oxford Blue, Wild Sand, Dark, Base Text)
  surface: {
    white: "#ffffff",
    wildSand: "#F6F6F6", // Light surface alt
    bgHero: "#f9f5ef", // Hero image backdrop tone
    bgEvidence: "#f8f5ef", // Evidence cream band
    bgToggle: "#f5f3f0", // Pricing toggle group
    bgInputMuted: "#ededed", // Brand-card check dot bg
    ebony: "#101828", // Dark footer / display surface
    oxfordBlue: "#364153",
    dark: "#141B34",
    baseText500: "#28374D",
  },

  // Brand accents
  brand: {
    // Mobile hero — "Weight Loss" leading word tone
    heroAccentTan: "#ad8d71",
    // Mobile hero — $149 price gradient (top → bottom)
    priceGradientStart: "#705246",
    priceGradientEnd: "#463028",
    // Desktop pricing card border (flagged in CRO critique — recommend
    // moving to saveGreen for medical-context coherence; keep tokenized
    // for now so the swap is a single value edit)
    pricingCardAccentCoral: "#ff6b4a",
  },

  // Semantic green for savings / intro pills
  save: {
    text: "#166534",
    textDark: "#1a804d",
    pillBg: "#DCFCE7",
    chipBg: "#d4f5d4",
  },

  // Disclosure / muted strikethrough
  muted2: "#9aa1a8",
} as const;

// ===========================================================================
// TYPOGRAPHY
// ===========================================================================
export const font = {
  /** Desktop display face — Fraunces variable. Loaded in layout.tsx. */
  display: 'var(--font-display, var(--font-wlv5-display, "Fraunces"))',
  /** Mobile display face — Plus Jakarta Sans (revised mobile uses this). */
  displayMobile: '"Plus Jakarta Sans"',
  /** Body face — Rethink Sans (already global via --font-basic). */
  body: 'var(--font-basic, "Rethink Sans")',
  /** Big price numerals — Plus Jakarta Sans Bold/ExtraBold per Figma. */
  numeric: '"Plus Jakarta Sans"',
  /** Heading fallback chain for serif environments without Fraunces. */
  serifFallback: '"Georgia", serif',
} as const;

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

/** Type scale — values in px. Matches Figma layer styles 1:1. */
export const fontSize = {
  // Display
  heroMobile: 30, // mobile hero — Fraunces 30px (was 36 in initial draft)
  heroSm: 36,
  heroMd: 44,
  heroLg: 48,
  heroXl: 54,
  heroXxl: 56, // section h2 mobile (evidence)
  heroXxxl: 60, // desktop hero peak
  // Card / section headings
  cardTitle: 28,
  cardTitleLg: 36,
  pricingHeadline: 44,
  sectionEyebrow: 12,
  // Body
  bodyXs: 12,
  bodySm: 14,
  bodyMd: 15,
  bodyBase: 16,
  bodyLg: 18,
  bodyXl: 20,
  // Numerics
  priceMobile: 30,
  priceDesktop: 56,
} as const;

export const lineHeight = {
  tight: 1.05,
  display: 1.07,
  snug: 1.15,
  body: 1.55,
  bodyRoomy: 1.6,
} as const;

export const letterSpacing = {
  tight: "-0.025em",
  snug: "-0.015em",
  normal: "0",
  wide: "0.04em",
  micro: "0.14em",
  eyebrow: "0.16em",
} as const;

// ===========================================================================
// SPACING (px-based, used in SCSS as literal values; Tailwind extend later)
// ===========================================================================
export const spacing = {
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  18: 72,
  20: 80,
  24: 96,
  28: 112,
  36: 144,
} as const;

// ===========================================================================
// RADIUS
// ===========================================================================
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
} as const;

// ===========================================================================
// SHADOW
// ===========================================================================
export const shadow = {
  card: "0 1px 3px rgba(0, 0, 0, 0.03)",
  cardLg: "0 10px 30px rgba(0, 0, 0, 0.04)",
  cta: "0 4px 12px rgba(0, 0, 0, 0.12)",
  ctaHover: "0 6px 18px rgba(0, 0, 0, 0.16)",
  stickyCta: "0 12px 32px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06)",
  toggleActive: "0 1px 4px rgba(0, 0, 0, 0.12)",
  evidenceImage: "0 12px 40px rgba(15, 15, 15, 0.10)",
} as const;

// ===========================================================================
// BREAKPOINTS (px) — Tailwind defaults aligned
// ===========================================================================
export const breakpoint = {
  sm: 600, // smallest mobile-up breakpoint
  md: 768, // mobile / desktop visibility split
  lg: 1024, // desktop hero typography lift
  xl: 1280, // page-rail max width
} as const;

// ===========================================================================
// RAIL / LAYOUT
// ===========================================================================
export const layout = {
  railMaxWidth: 1280,
  railPaddingMobile: 16,
  railPaddingTablet: 24,
  railPaddingDesktop: 32,
  evidenceImageHeightMobile: 280,
  evidenceImageHeightTablet: 360,
  evidenceImageHeightDesktop: 460,
  bannerCtaImageHeightMobile: 220,
  bannerCtaImageHeightMobileLg: 280,
} as const;

// ===========================================================================
// COMPOSITE EXPORT
// ===========================================================================
export const tokens = {
  color,
  font,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
  spacing,
  radius,
  shadow,
  breakpoint,
  layout,
} as const;

export type WLV5Tokens = typeof tokens;
export default tokens;
