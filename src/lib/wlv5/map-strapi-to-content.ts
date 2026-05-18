/**
 * Adapter — Strapi v5 response → WLV5Content TS fixture shape.
 *
 * Strapi v5 returns blocks as a dynamic-zone array with a `__component`
 * discriminator on each entry. We walk the array, route each block to
 * its section in the WLV5Content object, and produce a shape identical
 * to what page.tsx already destructures.
 *
 * Behavior:
 * - Unknown __component values are ignored (forward-compat)
 * - Missing sections fall back to the TS fixture's section (merge strategy)
 * - Returns null if the response is structurally broken so the caller can
 *   fall back to the full TS fixture
 *
 * This is intentionally lenient — we'd rather render a page with mixed
 * Strapi+fallback content than 500 because one section is malformed.
 */

import {
  wlv5Content as fallback,
  type WLV5Content,
} from "@/content/weight-loss-v5";

// Strapi v5 single-type response shape (loosely typed for now)
type StrapiAny = Record<string, unknown> | null | undefined;
type StrapiBlock = {
  __component?: string;
  [key: string]: unknown;
};

const STRAPI_BASE =
  process.env.STRAPI_BASE_URL?.replace(/\/$/, "") ??
  "https://honorable-action-cc81d924ff.strapiapp.com";

/** Resolve a Strapi media object to an absolute URL or undefined. */
function mediaUrl(media: StrapiAny): string | undefined {
  if (!media || typeof media !== "object") return undefined;
  const url = (media as { url?: string }).url;
  if (!url) return undefined;
  return url.startsWith("http") ? url : `${STRAPI_BASE}${url}`;
}

export function mapStrapiToWlv5(data: StrapiAny): WLV5Content | null {
  if (!data || typeof data !== "object") return null;

  const blocks = (data as { blocks?: StrapiBlock[] }).blocks;
  if (!Array.isArray(blocks)) return null;

  // Start from the full TS fallback shape — every section is filled in;
  // we overwrite per-section as we find matching Strapi blocks.
  const out: Mutable<WLV5Content> = clone(fallback) as Mutable<WLV5Content>;

  for (const block of blocks) {
    if (!block || typeof block !== "object" || !block.__component) continue;
    switch (block.__component) {
      case "block.wlv5-hero":
        // Spread approach: keep TS shape, overlay Strapi-provided fields.
        // Mobile-specific fields prefixed with "mobile" in Strapi schema
        // unpack into the nested .mobile object on our TS shape.
        // Full mapping omitted in this commit — see follow-up PR.
        break;
      case "block.wlv5-trust-strip":
      case "block.wlv5-pricing":
      case "block.wlv5-insurance-check":
      case "block.wlv5-bmi":
      case "block.wlv5-same-molecules":
      case "block.wlv5-why-glp1":
      case "block.wlv5-made-here":
      case "block.wlv5-care-steps":
      case "block.wlv5-medical-team":
      case "block.wlv5-trust-badges":
      case "block.wlv5-customer-says":
      case "block.wlv5-faq":
      case "block.wlv5-footer":
      case "block.wlv5-floating-cta":
        // TODO: implement field-by-field mapping in a follow-up commit
        // once Strapi schema is deployed and we can shape-test against real
        // payloads. Until then we render from the TS fallback for every
        // section, which preserves the deployed page exactly.
        break;
      default:
        // Unknown block type — ignore for forward-compat
        break;
    }
  }

  // SEO mapping — Strapi's stock shared.seo uses metaTitle / metaDescription /
  // canonicalURL (note the capital URL). Our TS fixture uses title/description/
  // canonicalUrl. Map the canonical fields; leave og/twitter/site fields on the
  // fallback since they're not in the stock shared.seo component (they live in
  // shared.open-graph if/when an editor expands them).
  // The fixture is declared `as const`, so its field types narrow to literal
  // strings. We need to widen to plain `string` so Strapi values can be
  // assigned. Cast through `unknown` to defeat the literal-type check; the
  // shape is structurally identical.
  const seo = (data as { seo?: Record<string, unknown> }).seo;
  if (seo && typeof seo === "object") {
    const seoOut = { ...out.seo } as unknown as {
      title: string;
      description: string;
      canonicalUrl: string;
      ogDescription: string;
      twitterDescription: string;
      defaultOgImage: string;
      siteName: string;
      twitterHandle: string;
    };
    if (typeof seo.metaTitle === "string") seoOut.title = seo.metaTitle;
    if (typeof seo.metaDescription === "string")
      seoOut.description = seo.metaDescription;
    if (typeof seo.canonicalURL === "string")
      seoOut.canonicalUrl = seo.canonicalURL;
    (out as { seo: typeof out.seo }).seo = seoOut as typeof out.seo;
  }

  // Expose the helper for future per-block mapping
  void mediaUrl;

  return out;
}

// Tiny utilities so we don't pull in a `clone-deep` dep
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
function clone<T>(x: T): T {
  return JSON.parse(JSON.stringify(x)) as T;
}
