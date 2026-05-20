'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { AdminUsers } from "@/components/admin/AdminUsers"

export default function AdminUsersPage() {
  return (
    <EnhancedDashboardShell isAdmin>
      <AdminUsers />
    </EnhancedDashboardShell>
  )
}
