import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt_decode from "jwt-decode";

const publicRoutes = [
  "/",
  "/pricing",
  "/privacy",
  "/terms",
  "/contact",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

const adminRoutes = ["/admin"];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Get token from cookies
  const token = request.cookies.get("supabase-auth-token")?.value;

  // Check if route is public
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route + "/"));

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // If no token and not public route, redirect to login
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Verify token
  try {
    const decoded: any = jwt_decode(token);

    // Check if token is expired
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("supabase-auth-token");
      return response;
    }

    // Check admin routes
    if (adminRoutes.some((route) => pathname.startsWith(route))) {
      const userRole = decoded.role || decoded.user_role;
      if (userRole !== "admin") {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }

    return NextResponse.next();
  } catch (error) {
    // Invalid token
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("supabase-auth-token");
    return response;
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};
