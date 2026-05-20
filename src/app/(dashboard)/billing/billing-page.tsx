'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { BillingOverview } from "@/components/billing/BillingOverview"

export default function BillingPage() {
  return (
    <EnhancedDashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Billing & Subscription</h1>
          <p className="text-slate-400 mt-2">Manage your account, plan, and payment methods</p>
        </div>
        <BillingOverview />
      </div>
    </EnhancedDashboardShell>
  )
}
