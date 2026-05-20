'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { AdminAnalytics } from "@/components/admin/AdminAnalytics"

export default function AdminAnalyticsPage() {
  return (
    <EnhancedDashboardShell isAdmin>
      <AdminAnalytics />
    </EnhancedDashboardShell>
  )
}
