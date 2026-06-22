'use client'

import React, { useState } from "react"
import { EnhancedSidebar } from "./EnhancedSidebar"
import { DashboardTopbar } from "./EnhancedTopbar"
import { Footer } from "./Footer"
import { Menu, X } from "lucide-react"

interface EnhancedDashboardShellProps {
  children: React.ReactNode
  isAdmin?: boolean
  onSearch?: (query: string) => void
}

export function EnhancedDashboardShell({ children, isAdmin = false, onSearch }: EnhancedDashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen)
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-slate-900/95 border-b border-white/10 flex items-center justify-between px-4">
        <div className="text-lg font-bold text-emerald-400">RGIE</div>
        <button
          onClick={handleMenuToggle}
          className="p-2 hover:bg-white/10 rounded-lg transition"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50 top-16"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop and Mobile */}
      <div
        className={`fixed lg:static top-16 lg:top-0 left-0 z-40 h-[calc(100vh-4rem)] lg:h-screen lg:z-auto transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <EnhancedSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} isAdmin={isAdmin} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col mt-16 lg:mt-0 overflow-hidden">
        {/* Topbar - Desktop only */}
        <div className="hidden lg:block border-b border-white/10 px-6 py-4 bg-slate-900/50 sticky top-0 z-40 flex-shrink-0">
          <DashboardTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} onSearch={onSearch} />
        </div>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="px-4 py-6 sm:px-6 lg:px-6 max-w-7xl mx-auto w-full">{children}</div>
        </main>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-white/10">
          <Footer />
        </div>
      </div>
    </div>
  )
}
