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

const getUserIdFromRequest = (request: NextRequest) => {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  const decoded: any = jwtDecode(token);
  return decoded.sub as string | null;
};

export async function GET(request: NextRequest) {
  try {
    const userId = getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: subscription, error } = await supabaseAdmin
      .from("subscriptions")
      .select("*, subscription_plans(id, name, price_monthly, price_yearly, description, features)")
      .eq("user_id", userId)
      .eq("status", "active")
      .single();

    if (error) {
      console.error("Failed to fetch subscription:", error);
      return NextResponse.json({ error: "Failed to fetch subscription" }, { status: 500 });
    }

    return NextResponse.json(subscription || null, { status: 200 });
  } catch (error) {
    console.error("Subscription GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
