"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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
} from "lucide-react";

const userNavItems = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/projects", label: "Projects", icon: LayoutDashboard },
  { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/documents", label: "Documents", icon: BookOpen },
  { href: "/templates", label: "Templates", icon: ClipboardList },
  { href: "/billing", label: "Billing", icon: LifeBuoy },
  { href: "/settings", label: "Settings", icon: Settings2 },
];

const adminNavItems = [
  {
    href: "/admin/analytics",
    label: "Analytics",
    icon: BarChart3,
  },

  {
    href: "/admin/knowledge-base",
    label: "Knowledge Base",
    icon: Database,
  },

  {
    href: "/admin/subscriptions",
    label: "Subscriptions",
    icon: CreditCard,
  },

  {
    href: "/admin/templates",
    label: "Templates",
    icon: ClipboardList,
  },

  {
    href: "/admin/users",
    label: "Users",
    icon: Users2,
  },
];

export function DashboardSidebar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const navItems =
    user?.role === "admin"
      ? adminNavItems
      : userNavItems;

  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-6 border-r border-white/10 bg-slate-950/90 px-5 py-8 text-slate-300 lg:flex">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Workspace
        </p>

        <p className="mt-3 text-2xl font-semibold text-white">
          PowerDesk
        </p>

        <div className="mt-4 rounded-xl bg-slate-900 p-3">
          <p className="text-sm text-slate-400">
            Logged in as
          </p>

          <p className="mt-1 font-medium text-white">
            {user?.fullName || "Guest"}
          </p>

          <p className="text-xs uppercase text-cyan-400">
            {user?.role || "user"}
          </p>
        </div>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <Icon className="h-4 w-4" />

              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}