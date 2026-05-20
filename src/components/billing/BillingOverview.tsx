'use client'

import React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge-enhanced"
import { Progress } from "@/components/ui/progress"
import { Download, Receipt } from "lucide-react"

interface BillingOverviewProps {
  currentPlan?: string
  nextBillingDate?: string
  usage?: {
    documents: number
    projects: number
    apiCalls: number
  }
  usageLimits?: {
    documents: number
    projects: number
    apiCalls: number
  }
}

export function BillingOverview({
  currentPlan = "Professional",
  nextBillingDate = "June 15, 2024",
  usage = { documents: 45, projects: 3, apiCalls: 12500 },
  usageLimits = { documents: 100, projects: 5, apiCalls: 50000 },
}: BillingOverviewProps) {
  const getUsagePercent = (used: number, limit: number) => Math.round((used / limit) * 100)

  return (
    <div className="space-y-6">
      {/* Current Plan Card */}
      <Card className="p-6 bg-gradient-to-r from-emerald-500/10 to-slate-900 border-emerald-500/30">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Current Plan</h3>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-emerald-400">{currentPlan}</span>
              <Badge variant="success">Active</Badge>
            </div>
            <p className="text-sm text-slate-400">Next billing: {nextBillingDate}</p>
          </div>
          <Button className="bg-emerald-500 hover:bg-emerald-600">Upgrade Plan</Button>
        </div>
      </Card>

      {/* Usage Stats */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        {[
          { label: "Documents Used", value: usage.documents, limit: usageLimits.documents },
          { label: "Projects Used", value: usage.projects, limit: usageLimits.projects },
          { label: "API Calls", value: usage.apiCalls, limit: usageLimits.apiCalls },
        ].map((stat) => (
          <Card key={stat.label} className="p-4 bg-slate-800/30 border-white/10">
            <p className="text-sm text-slate-400 mb-3">{stat.label}</p>
            <div className="space-y-2">
              <p className="font-semibold">
                {stat.value.toLocaleString()} / {stat.limit.toLocaleString()}
              </p>
              <Progress value={getUsagePercent(stat.value, stat.limit)} />
              <p className="text-xs text-slate-500">{getUsagePercent(stat.value, stat.limit)}% used</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Invoices */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Billing History</h3>
        <div className="space-y-2">
          {[
            { date: "May 15, 2024", amount: "$79.00", status: "paid" },
            { date: "April 15, 2024", amount: "$79.00", status: "paid" },
            { date: "March 15, 2024", amount: "$79.00", status: "paid" },
          ].map((invoice, i) => (
            <Card key={i} className="p-4 bg-slate-800/20 border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Receipt className="text-slate-500" size={20} />
                <div>
                  <p className="font-medium">{invoice.date}</p>
                  <p className="text-sm text-slate-400">{invoice.amount}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="success" className="text-xs capitalize">
                  {invoice.status}
                </Badge>
                <Button variant="ghost" size="sm">
                  <Download size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
