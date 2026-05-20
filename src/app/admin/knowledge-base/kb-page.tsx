'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { KnowledgeBase } from "@/components/dashboard/KnowledgeBase"
import { knowledgeBase } from "@/constants/mockData"

export default function KnowledgeBasePage() {
  return (
    <EnhancedDashboardShell isAdmin>
      <KnowledgeBase articles={knowledgeBase as any} />
    </EnhancedDashboardShell>
  )
}
