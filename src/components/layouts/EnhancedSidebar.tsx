'use client'

import React, { useState } from "react"
import {
  BarChart3,
  MessageSquare,
  FileText,
  FolderOpen,
  Settings,
  HelpCircle,
  LayoutDashboard,
  Users,
  BarChart4,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: string | number
  children?: NavItem[]
}

interface EnhancedSidebarProps {
  isOpen?: boolean
  onToggle?: () => void
  isAdmin?: boolean
}

export function EnhancedSidebar({ isOpen = true, onToggle, isAdmin = false }: EnhancedSidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const userNavItems: NavItem[] = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      label: "AI Assistant",
      href: "/dashboard/ai-assistant",
      icon: <MessageSquare size={18} />,
      badge: 2,
    },
    {
      label: "Documents",
      href: "/dashboard/documents",
      icon: <FileText size={18} />,
    },
    {
      label: "Projects",
      href: "/dashboard/projects",
      icon: <FolderOpen size={18} />,
    },
    {
      label: "Billing",
      href: "/dashboard/billing",
      icon: <BarChart3 size={18} />,
    },
    {
      label: "Templates",
      href: "/dashboard/templates",
      icon: <FileText size={18} />,
    },
    {
      label: "Settings",
      href: "/dashboard/settings",
      icon: <Settings size={18} />,
    },
  ]

  const adminNavItems: NavItem[] = [
    {
      label: "Admin Panel",
      href: "/admin",
      icon: <LayoutDashboard size={18} />,
    },
    {
      label: "Analytics",
      href: "/admin/analytics",
      icon: <BarChart4 size={18} />,
    },
    {
      label: "Users",
      href: "/admin/users",
      icon: <Users size={18} />,
    },
    {
      label: "Subscriptions",
      href: "/admin/subscriptions",
      icon: <BarChart3 size={18} />,
    },
    {
      label: "Knowledge Base",
      href: "/admin/knowledge-base",
      icon: <HelpCircle size={18} />,
    },
    {
      label: "Templates",
      href: "/admin/templates",
      icon: <FileText size={18} />,
    },
  ]

  const navItems = isAdmin ? adminNavItems : userNavItems

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-slate-900/80 border-r border-white/10 transition-all duration-300",
        isOpen ? "w-64" : "w-20"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        {isOpen && (
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-emerald-400">
            <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center">✓</div>
            <span className="hidden md:inline">RGIE</span>
          </Link>
        )}
        <Button variant="ghost" size="icon" onClick={onToggle} className="ml-auto">
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1">
        <nav className="space-y-1 p-2">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 text-slate-300 hover:text-white hover:bg-white/5",
                    isOpen ? "px-4" : "px-2 justify-center"
                  )}
                >
                  {item.icon}
                  {isOpen && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <span className="text-xs bg-emerald-500/30 text-emerald-300 rounded-full px-2 py-1">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Button>
              </Link>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="p-2 border-t border-white/10 space-y-2">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-white/5",
            isOpen ? "px-4" : "px-2 justify-center"
          )}
        >
          <HelpCircle size={18} />
          {isOpen && <span>Help</span>}
        </Button>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 text-red-400 hover:text-red-300 hover:bg-red-500/10",
            isOpen ? "px-4" : "px-2 justify-center"
          )}
        >
          <LogOut size={18} />
          {isOpen && <span>Logout</span>}
        </Button>
      </div>
    </div>
  )
}
