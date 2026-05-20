import { NextRequest, NextResponse } from "next/server";

/**
 * GET /api/auth/callback
 * Handle OAuth redirects from Supabase
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next") || "/dashboard";

  if (!code) {
    return NextResponse.redirect(new URL("/login?error=no_code", request.url));
  }

  // Exchange code for session is handled by Supabase client-side
  // Redirect to dashboard
  return NextResponse.redirect(new URL(next, request.url));
}
