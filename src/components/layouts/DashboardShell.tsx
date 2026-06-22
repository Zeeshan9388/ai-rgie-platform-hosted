"use client";

import { ReactNode, useState } from "react";
import { DashboardSidebar } from "@/components/layouts/DashboardSidebar";
import { DashboardTopbar } from "@/components/layouts/DashboardTopbar";
import { Footer } from "./Footer";
import { Menu, X } from "lucide-react";

interface DashboardShellProps {
  children: ReactNode;
  onSearch?: (query: string) => void;
}

export function DashboardShell({ children, onSearch }: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen bg-[#f7f9fc] text-slate-900 overflow-hidden">
      {/* Mobile hamburger button */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between bg-[#071426] px-4 py-3 lg:hidden">
        <h1 className="text-sm font-bold text-white">AI-Regi</h1>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-white hover:text-slate-200"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <div
        className={`fixed left-0 top-0 z-30 h-screen w-[240px] transform bg-[#071426] transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Add top padding to avoid overlap with hamburger */}
        <div className="pt-16 h-full">
          <DashboardSidebar />
        </div>
      </div>

      <div className="flex h-full lg:flex-row">
        {/* Desktop sidebar */}
        <div className="hidden lg:block h-full">
          <DashboardSidebar />
        </div>

        <main className="flex w-full flex-1 flex-col bg-[#f7f9fc] pt-16 lg:pt-0 overflow-hidden">
          <DashboardTopbar onSearch={onSearch} />

          <div className="flex-1 overflow-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1440px]">
              {children}
            </div>
          </div>

          <div className="flex-shrink-0">
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}