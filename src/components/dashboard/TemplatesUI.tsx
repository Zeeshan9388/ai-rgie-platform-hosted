'use client'

import React, { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge-enhanced"
import { Plus, Search, Edit, Trash2 } from "lucide-react"

interface Template {
  id: string
  name: string
  category: string
  description: string
  usageCount: number
  createdAt: string
  author: string
}

export function TemplatesUI({ templates }: { templates?: Template[] }) {
  const [searchQuery, setSearchQuery] = useState("")

  const defaultTemplates: Template[] = [
    {
      id: "1",
      name: "Electrical Site Assessment",
      category: "Assessment",
      description: "Comprehensive site evaluation template",
      usageCount: 42,
      createdAt: "Mar 10, 2024",
      author: "Admin",
    },
    {
      id: "2",
      name: "Compliance Audit Report",
      category: "Audit",
      description: "RGIE/AREI compliance checklist",
      usageCount: 28,
      createdAt: "Feb 25, 2024",
      author: "Admin",
    },
    {
      id: "3",
      name: "Installation Plan",
      category: "Planning",
      description: "Installation procedures and requirements",
      usageCount: 15,
      createdAt: "Jan 30, 2024",
      author: "Admin",
    },
  ]

  const displayTemplates = templates || defaultTemplates
  const filteredTemplates = displayTemplates.filter((template) =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Templates</h2>
          <p className="text-slate-400 mt-1">Manage document and workflow templates</p>
        </div>
        <Button className="gap-2 bg-emerald-500 hover:bg-emerald-600">
          <Plus size={18} />
          Create Template
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <Input
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-slate-800/50 border-white/10"
        />
      </div>

      {/* Templates Grid */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="p-5 bg-slate-800/30 border-white/10 hover:border-emerald-500/30 transition">
            <div className="space-y-4">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-white">{template.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {template.category}
                  </Badge>
                </div>
                <p className="text-sm text-slate-400">{template.description}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{template.usageCount} uses</span>
                <span>{template.createdAt}</span>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  View
                </Button>
                <Button variant="ghost" size="sm" className="px-2">
                  <Edit size={16} />
                </Button>
                <Button variant="ghost" size="sm" className="px-2 text-red-500 hover:text-red-600">
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <Card className="p-12 text-center bg-slate-800/20 border-white/5">
          <p className="text-slate-400">No templates found</p>
        </Card>
      )}
    </div>
  )
}
