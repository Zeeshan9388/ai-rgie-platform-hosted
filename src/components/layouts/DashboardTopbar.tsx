"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, UserCircle2, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";

interface DashboardTopbarProps {
  onSearch?: (query: string) => void;
}

export function DashboardTopbar({ onSearch }: DashboardTopbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const signOut = useAuthStore((state) => state.signOut);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearch?.(value);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();

    document.cookie =
      "supabase-auth-token=; path=/; max-age=0; samesite=lax";

    localStorage.removeItem("supabase-auth-token");
    localStorage.removeItem("user");

    signOut();

    router.push("/login");
  };

  return (
    <header
      suppressHydrationWarning
      className="sticky top-0 z-20 flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8 lg:py-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-[220px]">
          <h1 className="text-base font-semibold text-slate-950 sm:text-lg">
            Bonjour, Maxime 👋
          </h1>

          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            Voici un aperçu de vos projets et outils.
          </p>
        </div>

        <div className="hidden flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500 shadow-sm sm:flex sm:max-w-md">
          <Search className="h-4 w-4 flex-shrink-0" />

          <input
            suppressHydrationWarning
            value={searchQuery}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Rechercher..."
            autoComplete="off"
            className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 sm:text-sm"
          />
        </div>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <Button
            suppressHydrationWarning
            variant="ghost"
            size="sm"
            className="h-9 w-9 rounded-full border border-slate-200 bg-white p-0 text-slate-600 shadow-sm hover:bg-slate-50 hover:text-slate-900"
          >
            <Bell className="h-4 w-4" />
          </Button>

          <Link
            href="/settings"
            suppressHydrationWarning
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <UserCircle2 className="h-5 w-5" />
          </Link>

          <Button
            suppressHydrationWarning
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 sm:inline-flex"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500 shadow-sm sm:hidden">
        <Search className="h-4 w-4 flex-shrink-0" />

        <input
          suppressHydrationWarning
          value={searchQuery}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Rechercher..."
          autoComplete="off"
          className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </header>
  );
}