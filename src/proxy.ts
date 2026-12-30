import { NextResponse, type NextRequest } from "next/server";

/**
 * Harbour is closed (2026-12-29). Every page serves the static closure notice
 * and every API route answers 410 Gone — including the old nightly tour-reminder
 * job, in case a scheduled call ever reaches it.
 *
 * This replaces the session refresh that used to run here
 * (`updateSession` in src/lib/supabase/middleware.ts). Nothing on any request
 * path touches Supabase any more, which matters: the database is paused, and
 * the old login page loaded but failed on sign-in.
 *
 * To reopen, restore the previous version of this file and of vercel.json.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Harbour has closed" }, { status: 410 });
  }
  if (pathname === "/closed") {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL("/closed", request.url));
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
