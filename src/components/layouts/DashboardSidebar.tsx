"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  ClipboardList,
  Home,
  LayoutDashboard,
  LifeBuoy,
  Settings2,
  Sparkles,
  Users2,
  BarChart3,
  Database,
  CreditCard,
  LogOut,
  Zap,
} from "lucide-react";

const userNavItems = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/projects", label: "Projects", icon: LayoutDashboard },
  { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/documents", label: "Documents", icon: BookOpen },
  { href: "/knowledge-base", label: "Knowledge Base", icon: ClipboardList },
  { href: "/billing", label: "Billing", icon: LifeBuoy },
  { href: "/settings", label: "Settings", icon: Settings2 },
];
//knowledge-base
const adminNavItems = [
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/knowledge-base", label: "Knowledge Base", icon: Database },
  { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
  { href: "/admin/templates", label: "Templates", icon: ClipboardList },
  { href: "/admin/users", label: "Users", icon: Users2 },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const navItems = user?.role === "admin" ? adminNavItems : userNavItems;

  const handleSignOut = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("supabase-auth-token");
    document.cookie = "supabase-auth-token=; path=/; max-age=0; samesite=lax";
    router.push("/login");
  };

  return (
    <aside className="flex min-h-screen w-[240px] shrink-0 flex-col justify-between bg-[#071426] px-4 py-6 text-white lg:flex">
      <div>
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <Zap className="h-5 w-5 fill-blue-400" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-white">
              AI-Regi Workflow
            </p>
            <p className="text-xs text-slate-500">Dashboard</p>
          </div>
        </Link>

        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          {user?.role === "admin" ? "Admin" : "Platform"}
        </p>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-[#15243a] text-white shadow-sm"
                    : "text-slate-300 hover:bg-[#101d30] hover:text-white",
                ].join(" ")}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl bg-[#101d30] p-3">
          <p className="text-xs text-slate-500">Logged in as</p>
          <p className="mt-1 truncate text-sm font-semibold text-white">
            {user?.full_name || user?.fullName || "Guest"}
          </p>
          <p className="text-xs uppercase text-blue-300">
            {user?.role || "User"}
          </p>
        </div>

        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}