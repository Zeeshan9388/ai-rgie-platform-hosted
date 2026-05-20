'use client'

import { EnhancedDashboardShell } from "@/components/layouts/EnhancedDashboardShell"
import { ProjectsUI } from "@/components/projects/ProjectsUI"
import { projects } from "@/constants/mockData"

export default function ProjectsPage() {
  return (
    <EnhancedDashboardShell>
      <ProjectsUI projects={projects as any} />
    </EnhancedDashboardShell>
  )
}
