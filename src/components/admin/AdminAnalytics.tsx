'use client'

import React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge-enhanced"
import { TrendingUp, Users, FileText, DollarSign } from "lucide-react"

interface AnalyticsStat {
  label: string
  value: string | number
  change?: number
  icon: React.ReactNode
}

interface AdminAnalyticsProps {
  stats?: AnalyticsStat[]
}

export function AdminAnalytics({ stats }: AdminAnalyticsProps) {
  const defaultStats: AnalyticsStat[] = [
    {
      label: "Total Users",
      value: "1,243",
      change: 12,
      icon: <Users className="text-emerald-500" size={24} />,
    },
    {
      label: "Active Subscriptions",
      value: "856",
      change: 8,
      icon: <DollarSign className="text-blue-500" size={24} />,
    },
    {
      label: "Documents Processed",
      value: "12,543",
      change: 23,
      icon: <FileText className="text-purple-500" size={24} />,
    },
    {
      label: "Monthly Revenue",
      value: "$42,580",
      change: 15,
      icon: <TrendingUp className="text-amber-500" size={24} />,
    },
  ]

  const displayStats = stats || defaultStats

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Admin Analytics</h1>
        <p className="text-slate-400 mt-2">Overview of platform performance and metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {displayStats.map((stat, i) => (
          <Card key={i} className="p-6 bg-slate-800/30 border-white/10">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                {stat.change !== undefined && (
                  <div className="flex items-center gap-1">
                    <span className={`text-xs font-semibold ${stat.change > 0 ? "text-emerald-500" : "text-red-500"}`}>
                      {stat.change > 0 ? "+" : ""}{stat.change}%
                    </span>
                    <span className="text-xs text-slate-500">vs last month</span>
                  </div>
                )}
              </div>
              <div className="p-3 rounded-lg bg-slate-900/50">{stat.icon}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="p-6 bg-slate-800/30 border-white/10">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: "New user signup", user: "john@example.com", time: "2 minutes ago" },
            { action: "Plan upgraded", user: "acme@corp.com", time: "1 hour ago" },
            { action: "Documents processed", user: "System", time: "3 hours ago" },
            { action: "Support ticket closed", user: "support", time: "5 hours ago" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm font-medium">{item.action}</p>
                <p className="text-xs text-slate-500">{item.user}</p>
              </div>
              <span className="text-xs text-slate-500">{item.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
