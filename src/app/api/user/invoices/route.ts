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

    const { data, error } = await supabaseAdmin
      .from("invoices")
      .select("id, stripe_invoice_id, amount, currency, status, invoice_date, due_date, created_at, updated_at")
      .eq("user_id", userId)
      .order("invoice_date", { ascending: false });

    if (error) {
      console.error("Failed to fetch invoices:", error);
      return NextResponse.json({ error: "Failed to fetch invoices" }, { status: 500 });
    }

    return NextResponse.json(data || [], { status: 200 });
  } catch (error) {
    console.error("Invoices GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
