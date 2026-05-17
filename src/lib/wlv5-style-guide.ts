/**
 * WLV5 style guide — codified brand voice + content rules.
 *
 * Captured here so editorial decisions live in version control (not just in
 * someone's head). Reference these constants from content lint scripts,
 * Strapi pre-publish hooks, or just as a doc developers can grep.
 *
 * Last updated: 2026-05-15
 * Source of truth: design system architect + product owner decisions during
 * the WLV5 build-out.
 */

/** Brand-naming rules — applied to every customer-facing string. */
export const brandRules = {
  /**
   * The brand is "Heros" (capitalized) in all prose. The lowercase form
   * "heros." (with trailing period) is reserved exclusively for the logo
   * wordmark / lockup — never used inline in body copy or headlines.
   *
   * @example "What is Heros?"          ✓
   * @example "Heros is a telehealth..." ✓
   * @example "What is heros?"           ✗ (only correct on the literal logo)
   */
  capitalization: "Heros (Title case) in prose; heros. (lowercase + period) for logo wordmark only",

  /**
   * No possessive apostrophe on "Heros." Treat the brand name as adjectival
   * when describing its products / services. This avoids the awkward
   * "Heros's" form and aligns with how the brand is spoken aloud.
   *
   * @example "Heros ingredients"        ✓
   * @example "Heros skincare"           ✓
   * @example "Heros' ingredients"       ✗
   * @example "Heros's ingredients"      ✗
   * @example "Hero's skincare"          ✗ (this is a typo of "Heros")
   */
  possessive: "No apostrophe — brand used as adjectival modifier (Heros X, never Heros' X)",

  /** Trademark / registration symbols — none used; brand is not formally ®. */
  trademark: "No ® / ™ on Heros itself. Use ® only when naming competing brand drugs (Wegovy®, Zepbound®, etc.)",
} as const;

/** Punctuation + glyph rules — guard against Word/Docs paste artifacts. */
export const glyphRules = {
  /**
   * Always use HYPHEN-MINUS (U+002D, plain `-`) for word compounds and
   * number ranges. Never the non-breaking hyphen (U+2011) or en-dash
   * (U+2013), which sneak in from Word / Google Docs paste.
   *
   * @example "FDA-registered"           ✓ U+002D
   * @example "state-licensed"           ✓ U+002D
   * @example "2-4 weeks"                ✓ U+002D
   * @example "FDA‑registered"            ✗ U+2011 non-breaking hyphen
   * @example "FDA–registered"           ✗ U+2013 en-dash
   */
  hyphens: "U+002D only for compounds and ranges. Strip U+2011 / U+2013 on paste.",

  /**
   * Em-dashes (U+2014, —) are correct for sentence-level interruptions /
   * parenthetical clauses. Use real em-dashes, not double-hyphens.
   *
   * @example "Heros is built around the same molecules — prescribed by..." ✓
   * @example "Heros is built around the same molecules -- prescribed by..." ✗
   */
  emDashes: "U+2014 (—) for parenthetical interruptions; never `--`",

  /**
   * Ellipsis: prefer the character (U+2026, …) over three periods (...) in
   * marketing copy. Three periods are acceptable in transcripts / quotes.
   */
  ellipsis: "U+2026 (…) in marketing copy; `...` only in transcripts",

  /**
   * Curly / smart quotes (U+2018 ’, U+201C “, U+201D ”) for prose. Straight
   * quotes only in code samples and form input.
   */
  quotes: "Curly quotes for prose, straight quotes only in code and inputs",

  /**
   * District abbreviation — always comma + period after city, then "D.C."
   * with periods. Avoid "Washington DC" or "Washington D.C." (no comma).
   *
   * @example "Washington, D.C."         ✓
   * @example "Washington D.C."          ✗ (missing comma)
   * @example "Washington DC"            ✗ (missing periods)
   */
  washingtonDC: "Washington, D.C. — comma before, periods within",
} as const;

/** Currency + pricing claim rules. Health-product compliance matters here. */
export const pricingRules = {
  /**
   * When advertising an intro price, the recurring price MUST appear in the
   * same visual unit. FTC has explicitly cited compounded-GLP-1 marketers
   * for promoting intro pricing without after-terms.
   *
   * @example "From $149 first month · $199/mo after · cancel anytime" ✓
   * @example "From $149/mo"                                            ✗ (no after-disclosure)
   */
  introPriceDisclosure: "Intro price MUST appear alongside the recurring price in the same unit",

  /**
   * Comparative pricing claims (e.g., "Brand-name retail GLP-1 $1,349/mo")
   * need a citation. Substantiation requirement under FTC ad rules.
   */
  comparativePricingCitation: "Cite the source of any comparison price (Eli Lilly list, GoodRx, etc.)",

  /**
   * Currency formatting — no decimals on whole-dollar amounts in marketing.
   * "$149" not "$149.00". Use cents only in legal/checkout contexts.
   */
  decimals: "$149 in marketing, $149.00 only in legal/checkout",

  /**
   * Per-month abbreviation: "$149/mo" for compact UI (pills, badges, hero
   * eyebrows). "$149/month" for body copy, where space allows.
   */
  perMonth: "$X/mo in UI chrome, $X/month in body copy",
} as const;

/** Medical-content compliance — touched by FDA / FTC review pressure. */
export const complianceRules = {
  /**
   * Compounded GLP-1s are NOT FDA-approved. This disclosure must appear
   * near pricing claims and CTA placements, not buried in the footer.
   */
  compoundedDisclosure:
    "Compounded medications are not FDA-approved. Disclosure required near pricing claims.",

  /**
   * Don't claim Heros studies the active molecules. Heros prescribes
   * compounded versions of molecules studied by published trials. Use the
   * disclaimer pattern from the Evidence section.
   */
  studyAttribution:
    "Cited trials study the active molecules. Heros prescribes compounded versions; Heros itself is not the subject of those trials.",

  /**
   * Avoid weight-loss outcome guarantees. "Patients may experience..." or
   * "Individual results vary" must accompany testimonial claims.
   */
  outcomeClaims:
    "No outcome guarantees. Testimonials must carry 'individual results vary' disclaimer.",
} as const;

/** Composite export — single object for content-lint consumers. */
export const wlv5StyleGuide = {
  brandRules,
  glyphRules,
  pricingRules,
  complianceRules,
} as const;

export type WLV5StyleGuide = typeof wlv5StyleGuide;
export default wlv5StyleGuide;
