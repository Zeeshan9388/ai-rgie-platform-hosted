'use client'

import React, { useState } from "react"
import { EnhancedSidebar } from "./EnhancedSidebar"
import { DashboardTopbar } from "./EnhancedTopbar"
import { Footer } from "./Footer"

interface EnhancedDashboardShellProps {
  children: React.ReactNode
  isAdmin?: boolean
}

export function EnhancedDashboardShell({ children, isAdmin = false }: EnhancedDashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <EnhancedSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} isAdmin={isAdmin} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="border-b border-white/10 px-6 py-4 bg-slate-900/50 sticky top-0 z-40">
          <DashboardTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        </div>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="px-6 py-6 max-w-7xl mx-auto">{children}</div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}
