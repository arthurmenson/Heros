/**
 * WLV5 content fetcher — Strapi → TS fallback, with draft-mode support.
 *
 * Phase 7 of the /figma-to-live skill. Sequence:
 *
 *   1. Detect Next.js draftMode (Strapi draft preview)
 *   2. Fetch /api/weight-loss-v5?populate=deep from Strapi
 *      (with status=draft if in draft mode, default=published otherwise)
 *   3. If 200 + parses: return mapped data
 *   4. If anything fails: fall back to wlv5Content from TS fixtures
 *
 * "Staging" for v5 lives inside the production Strapi via the
 * Draft/Publish workflow:
 *   - Editor edits → saves Draft (NOT visible to public)
 *   - Editor clicks "Preview" in Strapi admin → /api/preview enables
 *     Next.js draftMode → this function fetches ?status=draft
 *   - Editor clicks "Publish" → content visible to public
 *
 * No separate Strapi environment required. Single source of truth.
 */

import { draftMode } from "next/headers";
import {
  wlv5Content as fallback,
  type WLV5Content,
} from "@/content/weight-loss-v5";
import { mapStrapiToWlv5 } from "./map-strapi-to-content";

const STRAPI_BASE =
  process.env.STRAPI_BASE_URL ??
  "https://honorable-action-cc81d924ff.strapiapp.com";

const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

// ISR window — webhook revalidation handles immediate updates; this is
// the worst-case cache age.
const REVALIDATE_SECONDS = 60;

export async function getWlv5Content(): Promise<WLV5Content> {
  // No token configured → fall back silently (e.g., local dev without
  // .env.local set up)
  if (!STRAPI_TOKEN) {
    return fallback;
  }

  // Detect draft mode (Strapi preview)
  let isDraft = false;
  try {
    const dm = await draftMode();
    isDraft = dm.isEnabled;
  } catch {
    // draftMode() throws if called outside a request context; fine to
    // treat as not-in-draft
    isDraft = false;
  }

  try {
    const params = new URLSearchParams();
    params.set("populate[blocks][populate]", "*");
    params.set("populate[seo][populate]", "*");
    if (isDraft) {
      // Strapi v5: ?status=draft returns the draft version when authenticated
      params.set("status", "draft");
    }

    const url = `${STRAPI_BASE}/api/weight-loss-v5?${params.toString()}`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${STRAPI_TOKEN}` },
      // In draft mode skip ISR (always fresh); otherwise standard revalidate.
      ...(isDraft
        ? { cache: "no-store" as const }
        : { next: { revalidate: REVALIDATE_SECONDS, tags: ["wlv5"] } }),
    });

    // Strapi schema not yet deployed → 404, falls through to fallback
    if (!res.ok) {
      console.warn(
        `[wlv5] Strapi /api/weight-loss-v5 returned ${res.status}; using TS fallback`,
      );
      return fallback;
    }

    const json = await res.json();
    const mapped = mapStrapiToWlv5(json.data);

    // If the adapter couldn't map (missing required fields, etc.), use fallback
    if (!mapped) {
      console.warn(
        "[wlv5] Strapi response failed to map to WLV5Content shape; using TS fallback",
      );
      return fallback;
    }

    return mapped;
  } catch (err) {
    // Network / parse / unexpected error → fall back gracefully
    console.error("[wlv5] Strapi fetch failed:", err);
    return fallback;
  }
}

/** True when the current request is in Next.js draft mode. Useful for
 *  rendering a "Preview mode" banner with an exit button. */
export async function isInDraftMode(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}
