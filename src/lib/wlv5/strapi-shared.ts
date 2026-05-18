/**
 * Single source of truth for Strapi ↔ WLV5-fixture field-name inversions
 * and typed converters for the shared components used across the v5
 * dynamic zone.
 *
 * Why this file exists
 * --------------------
 * During the night-long /weight-loss-v5 build we hit 6 separate
 * ValidationErrors and 3 silent fall-throughs because the same shared
 * components were referenced with different field names in different
 * files:
 *
 *   - `shared.button-link` uses `text` but the fixture uses `label`
 *   - `shared.text` wraps in `content`, the fixture uses raw strings
 *   - `shared.faq-item` uses capital `Question`/`Answer`
 *   - `shared.seo` uses `metaTitle`/`metaDescription`/`canonicalURL`
 *   - Strapi media is `{ id, url, alternativeText, width, height }`,
 *     the fixture is `{ src, alt, width?, height? }`
 *
 * The seed script, the upload-media script, AND the adapter each had
 * their own copy of these conversions. Drift between them produced the
 * silent failures (e.g. SEO didn't propagate to the page for a while
 * because the adapter still mapped `seo.title` instead of `seo.metaTitle`).
 *
 * From now on:
 *   - Seed/upload-media import the FORWARD helpers (fixture → Strapi)
 *   - The Strapi-to-render adapter imports the REVERSE helpers (Strapi
 *     → fixture)
 *   - Schema field names live in scripts/strapi-schemas/wlv5/components/
 *     and are echoed in `STRAPI_FIELD_REFERENCE` below
 *
 * A change to a shared component's schema requires editing
 * STRAPI_FIELD_REFERENCE here once. After that, every consumer picks up
 * the new shape automatically.
 *
 * Run `scripts/validate-strapi-schemas.ts` to assert this file matches
 * the schema JSON files on disk.
 */

// ---------------------------------------------------------------------------
// 1. Strapi field-name reference (mirrors scripts/strapi-schemas/wlv5/
//    components/shared/*.json + the legacy v4 shared components reused by
//    v5). Update both this map and the schema JSON when a field changes.
// ---------------------------------------------------------------------------

export const STRAPI_FIELD_REFERENCE = {
  "shared.button-link": ["text", "href", "variant", "target"] as const,
  "shared.text": ["content"] as const,
  "shared.faq-item": ["Question", "Answer"] as const, // legacy capital naming
  "shared.seo": [
    "metaTitle",
    "metaDescription",
    "metaImage",
    "openGraph",
    "keywords",
    "metaRobots",
    "metaViewport",
    "canonicalURL",
    "structuredData",
  ] as const,
  "shared.wlv5-trust-pill": ["icon", "label"] as const,
  "shared.wlv5-bullet": ["label", "icon"] as const,
  "shared.wlv5-trust-strip-item": ["icon", "heading", "subhead"] as const,
  "shared.wlv5-pricing-tier": [
    "tierId",
    "label",
    "badgeLabel",
    "introBadge",
    "price",
    "priceSuffix",
    "per",
    "note",
  ] as const,
  "shared.wlv5-credential-pill": ["icon", "label"] as const,
  "shared.wlv5-care-step": [
    "number",
    "title",
    "description",
    "image",
  ] as const,
  "shared.wlv5-doctor": [
    "name",
    "credentials",
    "bio",
    "photo",
    "schools",
  ] as const,
  "shared.wlv5-testimonial-card": [
    "initial",
    "initialBg",
    "photo",
    "name",
    "meta",
    "rating",
    "quote",
  ] as const,
  "shared.wlv5-marquee-logo": [
    "label",
    "font",
    "weight",
    "sizePx",
    "trackingPx",
  ] as const,
} as const;

// ---------------------------------------------------------------------------
// 2. Strapi media shape (what comes back from /api/...?populate=*) and the
//    fixture image shape (what components expect).
// ---------------------------------------------------------------------------

export type StrapiMedia = {
  id?: number;
  url?: string;
  alternativeText?: string;
  width?: number;
  height?: number;
} | null | undefined;

export type FixtureImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

const DEFAULT_STRAPI_BASE =
  "https://honorable-action-cc81d924ff.strapiapp.com";

/**
 * Strapi media → fixture image shape. Returns undefined if URL missing.
 * Resolves relative Strapi URLs against the configured base.
 */
export function mediaFromStrapi(
  m: StrapiMedia,
  fallbackAlt = "",
  base = process.env.STRAPI_BASE_URL?.replace(/\/+$/, "") ??
    DEFAULT_STRAPI_BASE,
): FixtureImage | undefined {
  if (!m || !m.url) return undefined;
  return {
    src: m.url.startsWith("http") ? m.url : `${base}${m.url}`,
    alt: m.alternativeText ?? fallbackAlt,
    width: typeof m.width === "number" ? m.width : undefined,
    height: typeof m.height === "number" ? m.height : undefined,
  };
}

/**
 * Resolve an idMap reference to a Strapi media ID for the forward path.
 * Returns null if the ref isn't in the map — Strapi accepts null for
 * optional media fields.
 */
export function mediaIdFromMap(
  ref: string | undefined | null,
  idMap: Record<string, number>,
): number | null {
  return ref && idMap[ref] !== undefined ? idMap[ref] : null;
}

// ---------------------------------------------------------------------------
// 3. shared.button-link — fixture { label, href } ↔ Strapi { text, href }
// ---------------------------------------------------------------------------

export type FixtureCta = { label: string; href: string };
export type StrapiButtonLink = {
  text?: string;
  href?: string;
  variant?: string;
  target?: string;
} | null | undefined;

/** fixture CTA → Strapi button-link payload (forward). */
export function buttonLinkToStrapi(
  c: { label: string; href: string } | undefined | null,
): { text: string; href: string } | null {
  if (!c || typeof c.label !== "string" || typeof c.href !== "string") {
    return null;
  }
  return { text: c.label, href: c.href };
}

/** Strapi button-link → fixture CTA (reverse). */
export function buttonLinkFromStrapi(
  b: StrapiButtonLink,
): FixtureCta | undefined {
  if (!b || typeof b.text !== "string" || typeof b.href !== "string") {
    return undefined;
  }
  return { label: b.text, href: b.href };
}

// ---------------------------------------------------------------------------
// 4. shared.text — wraps a raw string in `{ content: "..." }`
// ---------------------------------------------------------------------------

/** Wrap a raw string as a Strapi shared.text component (forward). */
export function textToStrapi(s: string | undefined | null): { content: string } | null {
  return typeof s === "string" ? { content: s } : null;
}

/** Strapi shared.text → raw string (reverse). */
export function textFromStrapi(c: unknown): string | undefined {
  if (!c || typeof c !== "object") return undefined;
  const v = (c as { content?: unknown }).content;
  return typeof v === "string" ? v : undefined;
}

// ---------------------------------------------------------------------------
// 5. shared.faq-item — fixture { question, answer } ↔ Strapi { Question, Answer }
// ---------------------------------------------------------------------------

export type FixtureFaqItem = { question: string; answer: string };

export function faqItemToStrapi(
  i: { question?: string; answer?: string } | undefined | null,
): { Question: string; Answer: string } | null {
  if (!i || typeof i.question !== "string" || typeof i.answer !== "string") {
    return null;
  }
  return { Question: i.question, Answer: i.answer };
}

export function faqItemFromStrapi(item: unknown): FixtureFaqItem | undefined {
  if (!item || typeof item !== "object") return undefined;
  const x = item as { Question?: unknown; Answer?: unknown };
  if (typeof x.Question !== "string" || typeof x.Answer !== "string") {
    // tolerate lowercase from older payloads or alternative shapes
    const y = item as { question?: unknown; answer?: unknown };
    if (typeof y.question === "string" && typeof y.answer === "string") {
      return { question: y.question, answer: y.answer };
    }
    return undefined;
  }
  return { question: x.Question, answer: x.Answer };
}

// ---------------------------------------------------------------------------
// 6. shared.seo — fixture { title, description, canonicalUrl } ↔
//    Strapi { metaTitle, metaDescription, canonicalURL }
// ---------------------------------------------------------------------------

export type FixtureSeoSubset = {
  title: string;
  description: string;
  canonicalUrl: string;
};

const MAX_META_DESCRIPTION = 160;

function truncated160(s: string): string {
  if (s.length <= MAX_META_DESCRIPTION) return s;
  return s.slice(0, MAX_META_DESCRIPTION - 3).replace(/\s+\S*$/, "") + "...";
}

export function seoToStrapi(
  s: FixtureSeoSubset,
): { metaTitle: string; metaDescription: string; canonicalURL: string } {
  return {
    metaTitle: s.title,
    metaDescription: truncated160(s.description),
    canonicalURL: s.canonicalUrl,
  };
}

export function seoFromStrapi(
  s: unknown,
): Partial<FixtureSeoSubset> | undefined {
  if (!s || typeof s !== "object") return undefined;
  const x = s as {
    metaTitle?: unknown;
    metaDescription?: unknown;
    canonicalURL?: unknown;
  };
  const out: Partial<FixtureSeoSubset> = {};
  if (typeof x.metaTitle === "string") out.title = x.metaTitle;
  if (typeof x.metaDescription === "string") out.description = x.metaDescription;
  if (typeof x.canonicalURL === "string") out.canonicalUrl = x.canonicalURL;
  return Object.keys(out).length === 0 ? undefined : out;
}

// ---------------------------------------------------------------------------
// 7. Utility: pick first non-empty string from candidates (used in the
//    adapter's overlay merge logic).
// ---------------------------------------------------------------------------

export function pickString(...candidates: Array<unknown>): string | undefined {
  for (const c of candidates) {
    if (typeof c === "string" && c.length > 0) return c;
  }
  return undefined;
}
