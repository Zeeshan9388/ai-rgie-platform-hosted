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
 * GET /api/user/dashboard-stats
 * Get dashboard statistics for a user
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

      // Get user profile
      const { data: user, error: userError } = await supabaseAdmin
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      if (userError || !user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      // Get projects count
      const { count: projectsCount } = await supabaseAdmin
        .from("projects")
        .select("*", { count: "exact" })
        .eq("user_id", userId);

      // Get documents count
      const { count: documentsCount } = await supabaseAdmin
        .from("documents")
        .select("*", { count: "exact" })
        .eq("user_id", userId);

      // Get conversations count
      const { count: conversationsCount } = await supabaseAdmin
        .from("conversations")
        .select("*", { count: "exact" })
        .eq("user_id", userId);

      // Get recent projects
      const { data: recentProjects } = await supabaseAdmin
        .from("projects")
        .select("*")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false })
        .limit(5);

      // Get current month usage
      const currentMonth = new Date().toISOString().slice(0, 7);
      const { data: usage } = await supabaseAdmin
        .from("usage")
        .select("*")
        .eq("user_id", userId)
        .eq("month_year", currentMonth)
        .single();

      // Get subscription
      const { data: subscription } = await supabaseAdmin
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId)
        .single();

      return NextResponse.json(
        {
          user,
          stats: {
            projects: projectsCount || 0,
            documents: documentsCount || 0,
            conversations: conversationsCount || 0,
          },
          recentProjects: recentProjects || [],
          usage: usage || null,
          subscription: subscription || null,
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
