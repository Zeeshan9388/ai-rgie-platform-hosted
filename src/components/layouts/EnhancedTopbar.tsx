'use client'

import React, { useState } from "react"
import { Menu, X, Bell, Settings, LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

interface TopbarProps {
  onMenuClick?: () => void
  onSearch?: (query: string) => void
}

export function DashboardTopbar({ onMenuClick, onSearch }: TopbarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="flex items-center justify-between gap-4">
      {/* Left section */}
      <div className="flex items-center gap-3 flex-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="lg:hidden"
        >
          <Menu size={20} />
        </Button>
        
        <div className="relative flex-1 max-w-sm hidden md:block">
          <Input
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value)
              onSearch?.(event.target.value)
            }}
            placeholder="Search..."
            className="pl-10 bg-slate-800/50 border-white/10"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Bell size={20} />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Settings size={20} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-slate-900 border-white/10">
            <DropdownMenuItem>
              <User size={16} className="mr-2" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings size={16} className="mr-2" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-500">
              <LogOut size={16} className="mr-2" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
