'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { WelcomeMessage } from "@/components/dashboard/WelcomeMessage"
import { SettingsPage } from "@/components/settings/SettingsPage"

export default function SettingsPageComponent() {
  return (
    <EnhancedDashboardShell>
      <div className="space-y-6">
        <WelcomeMessage />
        <SettingsPage />
      </div>
    </EnhancedDashboardShell>
  )
}
