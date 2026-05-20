'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { SettingsPage } from "@/components/settings/SettingsPage"

export default function SettingsPageComponent() {
  return (
    <EnhancedDashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-slate-400 mt-2">Manage your account preferences and security</p>
        </div>
        <SettingsPage />
      </div>
    </EnhancedDashboardShell>
  )
}
