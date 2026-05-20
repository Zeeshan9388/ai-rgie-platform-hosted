'use client'

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge-enhanced"
import { Card } from "@/components/ui/card"
import { Plus, Search, Settings, Archive } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  status: "active" | "paused" | "archived"
  members: number
  documents: number
  updatedAt: string
}

interface ProjectsUIProps {
  projects?: Project[]
  onCreateProject?: () => void
  onSelectProject?: (id: string) => void
}

export function ProjectsUI({ projects = [], onCreateProject, onSelectProject }: ProjectsUIProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "paused" | "archived">("all")

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === "all" || project.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "success"
      case "paused":
        return "warning"
      case "archived":
        return "secondary"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Projects</h2>
          <p className="text-sm text-slate-400 mt-1">Manage your work and collaborate with teams</p>
        </div>
        <Button onClick={onCreateProject} className="gap-2 bg-emerald-500 hover:bg-emerald-600">
          <Plus size={18} />
          New Project
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-800/50 border-white/10"
          />
        </div>

        <div className="flex gap-2">
          {["all", "active", "paused", "archived"].map((status) => (
            <Button
              key={status}
              size="sm"
              variant={filterStatus === status ? "default" : "outline"}
              onClick={() => setFilterStatus(status as any)}
              className="capitalize"
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className="cursor-pointer hover:shadow-lg transition group p-5 bg-slate-800/30 border-white/10 hover:border-emerald-500/30"
            onClick={() => onSelectProject?.(project.id)}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white group-hover:text-emerald-300 transition truncate">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-2 mt-1">{project.description}</p>
                </div>
                <Badge variant={getStatusColor(project.status)} className="capitalize text-xs">
                  {project.status}
                </Badge>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{project.members} members</span>
                <span>{project.documents} documents</span>
                <span>{project.updatedAt}</span>
              </div>

              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                <Button size="sm" variant="outline" className="flex-1">
                  Open
                </Button>
                <Button size="sm" variant="ghost" className="px-2">
                  <Settings size={16} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <Card className="p-12 text-center bg-slate-800/20 border-white/5">
          <p className="text-slate-400">No projects found</p>
          <p className="text-xs text-slate-500 mt-2">
            {searchQuery ? "Try adjusting your search" : "Create your first project to get started"}
          </p>
        </Card>
      )}
    </div>
  )
}
