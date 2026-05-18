/**
 * Strapi → Next.js revalidate webhook.
 *
 * Configure in Strapi admin → Settings → Webhooks:
 *   URL: https://heroshealth.com/api/revalidate?secret=<STRAPI_REVALIDATE_SECRET>
 *   Events: entry.publish, entry.unpublish, entry.update
 *
 * Required env var on Vercel: STRAPI_REVALIDATE_SECRET (random 32+ char string)
 *
 * Strapi POSTs a body like:
 *   {
 *     "event": "entry.publish",
 *     "model": "weight-loss-v5",
 *     "entry": { ... }
 *   }
 *
 * We map the model to the route(s) it affects and call revalidatePath() on each.
 *
 * Per STRAPI_INTEGRATION.md §4.
 */

import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const SECRET = process.env.STRAPI_REVALIDATE_SECRET;

/** Strapi model → routes that depend on it. */
const ROUTE_MAP: Record<string, string[]> = {
  "weight-loss-v5": ["/weight-loss-v5"],
  "weight-loss-v4": ["/weight-loss-v4"],
  "weight-loss-v3": ["/weight-loss-v3"],
  "weight-loss-v2": ["/weight-loss-v2"],
  "weight-loss": ["/weight-loss"],
  // FAQ collection feeds multiple landing pages — revalidate all consumers
  faq: ["/faq", "/weight-loss-v5", "/weight-loss-v4"],
};

/** Strapi model → cache tags that depend on it (for revalidateTag). */
const TAG_MAP: Record<string, string[]> = {
  "weight-loss-v5": ["wlv5"],
};

export async function POST(req: NextRequest) {
  // Secret check (passed as ?secret=... query param)
  const secret = req.nextUrl.searchParams.get("secret");
  if (!SECRET || secret !== SECRET) {
    return NextResponse.json(
      { ok: false, error: "Invalid or missing secret" },
      { status: 401 },
    );
  }

  let body: { event?: string; model?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const model = body?.model ?? "";
  const event = body?.event ?? "";

  if (!model) {
    return NextResponse.json(
      { ok: false, error: "Missing model" },
      { status: 400 },
    );
  }

  const routes = ROUTE_MAP[model] ?? [];
  const tags = TAG_MAP[model] ?? [];

  routes.forEach((path) => {
    try {
      revalidatePath(path);
    } catch (err) {
      console.error(`[revalidate] revalidatePath(${path}) failed:`, err);
    }
  });

  tags.forEach((tag) => {
    try {
      // Next.js 16 requires a cache-life profile alongside the tag.
      // "default" is the standard profile bundled with Next.
      revalidateTag(tag, "default");
    } catch (err) {
      console.error(`[revalidate] revalidateTag(${tag}) failed:`, err);
    }
  });

  return NextResponse.json({
    ok: true,
    event,
    model,
    revalidated: { paths: routes, tags },
  });
}

// Reject other methods cleanly
export async function GET() {
  return NextResponse.json(
    { ok: false, error: "POST only" },
    { status: 405 },
  );
}
