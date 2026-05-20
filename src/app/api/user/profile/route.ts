import { supabaseAdmin } from "@/lib/supabase-admin";
import { NextRequest, NextResponse } from "next/server";
import jwtDecode from "jwt-decode";

const getTokenFromRequest = (request: NextRequest) => {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return request.cookies.get("supabase-auth-token")?.value || null;
};

/**
 * GET /api/user/profile
 * Get current user profile
 */
export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify token
    try {
      const decoded: any = jwtDecode(token);
      const userId = decoded.sub;

      if (!userId) {
        return NextResponse.json({ error: "Invalid token" }, { status: 401 });
      }

      // Fetch user profile
      const { data, error } = await supabaseAdmin
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      if (error || !data) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      return NextResponse.json(data, { status: 200 });
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
  } catch (error) {
    console.error("Get profile error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/user/profile
 * Update user profile
 */
export async function PUT(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify token
    try {
      const decoded: any = jwtDecode(token);
      const userId = decoded.sub;

      if (!userId) {
        return NextResponse.json({ error: "Invalid token" }, { status: 401 });
      }

      // Get update data
      const updates = await request.json();

      // Update user profile
      const { data, error } = await supabaseAdmin
        .from("users")
        .update(updates)
        .eq("id", userId)
        .select()
        .single();

      if (error || !data) {
        return NextResponse.json(
          { error: "Failed to update profile" },
          { status: 500 }
        );
      }

      return NextResponse.json(data, { status: 200 });
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
