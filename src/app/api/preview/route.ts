/**
 * Next.js draft-mode enable route.
 *
 * Editors click "Preview" in Strapi admin → opens this route with a
 * secret + redirect path → flips draft mode on → user sees draft
 * content on the live frontend until they exit preview mode.
 *
 * Per STRAPI_INTEGRATION.md §8 (Draft / Publish workflow).
 *
 * Strapi preview URL pattern to configure in admin (Settings → Preview):
 *   https://heroshealth.com/api/preview?secret=<STRAPI_PREVIEW_SECRET>&path=/weight-loss-v5
 *
 * On Vercel Preview deployments, replace heroshealth.com with the
 * branch-alias URL.
 *
 * Required env var: STRAPI_PREVIEW_SECRET (random 32+ char, different
 * from STRAPI_REVALIDATE_SECRET).
 */

import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const SECRET = process.env.STRAPI_PREVIEW_SECRET;

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (!SECRET || secret !== SECRET) {
    return NextResponse.json(
      { ok: false, error: "Invalid or missing secret" },
      { status: 401 },
    );
  }

  const path = req.nextUrl.searchParams.get("path") ?? "/";

  // Sanitize: only allow same-origin paths
  if (!path.startsWith("/") || path.startsWith("//")) {
    return NextResponse.json(
      { ok: false, error: "Invalid path" },
      { status: 400 },
    );
  }

  // Enable Next.js draft mode (sets a __prerender_bypass cookie)
  (await draftMode()).enable();

  // Redirect to the target page; subsequent fetches will see draftMode === true
  return NextResponse.redirect(new URL(path, req.url));
}
