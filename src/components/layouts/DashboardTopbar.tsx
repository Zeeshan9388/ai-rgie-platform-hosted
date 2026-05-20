"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, UserCircle2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { AuthService } from "@/services/api/auth.service";

export function DashboardTopbar() {
  const router = useRouter();
  const signOut = useAuthStore((state) => state.signOut);

  const handleSignOut = async () => {
    await AuthService.signOut();
    signOut();
    router.push("/login");
  };

  return (
    <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Dashboard</p>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
            Enterprise MVP
          </span>
        </div>
        <h1 className="text-3xl font-semibold text-white">Operational overview</h1>
      </div>
      <div className="flex flex-1 items-center gap-3 rounded-3xl border border-white/10 bg-slate-950 px-4 py-3 text-slate-300 sm:max-w-md">
        <Search className="h-4 w-4" />
        <input
          placeholder="Search projects, docs, or AI"
          className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
        />
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="rounded-full px-3 py-2 text-slate-300">
          <Bell className="h-4 w-4" />
        </Button>
        <Link href="/settings" className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
          <UserCircle2 className="h-4 w-4" />
          Account
        </Link>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
     
    </div>
  );
}
