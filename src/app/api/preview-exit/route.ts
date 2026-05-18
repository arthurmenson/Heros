/**
 * Next.js draft-mode disable route.
 *
 * Editor clicks "Exit preview" in the in-page preview banner → flips
 * draft mode off → user sees published content again.
 *
 * No secret required (just disables draft mode for the current session).
 */

import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  (await draftMode()).disable();

  const path = req.nextUrl.searchParams.get("path") ?? "/";
  if (!path.startsWith("/") || path.startsWith("//")) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.redirect(new URL(path, req.url));
}
