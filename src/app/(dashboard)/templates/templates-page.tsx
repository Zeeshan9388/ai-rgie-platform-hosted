'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { TemplatesUI } from "@/components/dashboard/TemplatesUI"

export default function TemplatesPage() {
  return (
    <EnhancedDashboardShell>
      <TemplatesUI />
    </EnhancedDashboardShell>
  )
}
