'use client'

import React, { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge-enhanced"
import { Search, BookOpen, ArrowRight } from "lucide-react"

interface Article {
  id: string
  title: string
  category: string
  articleNo: string
  summary: string
  views: number
  helpful: number
  createdAt: string
}

export function KnowledgeBase({ articles }: { articles?: Article[] }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const defaultArticles: Article[] = [
    {
      id: "1",
      title: "Earthing and Bonding",
      category: "Safety",
      articleNo: "RGIE 22-07",
      summary: "Rules for earth connection and protective conductors in electrical installations.",
      views: 345,
      helpful: 312,
      createdAt: "Nov 8, 2025",
    },
    {
      id: "2",
      title: "Overcurrent Protection",
      category: "Protection",
      articleNo: "AREI 52-12",
      summary: "Circuit breaker sizing and selective coordination guidelines for safety.",
      views: 289,
      helpful: 267,
      createdAt: "Oct 2, 2025",
    },
    {
      id: "3",
      title: "Cable Selection Guide",
      category: "Installation",
      articleNo: "RGIE 40-15",
      summary: "Selecting appropriate cable types and sizes for different applications.",
      views: 412,
      helpful: 389,
      createdAt: "Sep 15, 2025",
    },
  ]

  const displayArticles = articles || defaultArticles
  const categories = ["all", ...new Set(displayArticles.map((a) => a.category))]

  const filteredArticles = displayArticles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Knowledge Base</h1>
        <p className="text-slate-400 mt-2">Learn about electrical codes, compliance, and best practices</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <Input
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-slate-800/50 border-white/10"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((category) => (
          <Button
            key={category}
            size="sm"
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className="capitalize"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Articles */}
      <div className="space-y-3">
        {filteredArticles.map((article) => (
          <Card
            key={article.id}
            className="p-5 bg-slate-800/30 border-white/10 hover:border-emerald-500/30 hover:bg-slate-800/50 transition cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-emerald-500 shrink-0" />
                  <h3 className="font-semibold group-hover:text-emerald-300 transition">{article.title}</h3>
                </div>
                <p className="text-sm text-slate-400 line-clamp-2">{article.summary}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs">
                    {article.articleNo}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {article.category}
                  </Badge>
                </div>
              </div>

              <div className="text-right space-y-2">
                <div className="text-sm">
                  <p className="font-semibold">{article.helpful}</p>
                  <p className="text-xs text-slate-500">helpful</p>
                </div>
                <Button variant="ghost" size="sm" className="gap-1 text-emerald-400 hover:text-emerald-300">
                  Read <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <Card className="p-12 text-center bg-slate-800/20 border-white/5">
          <p className="text-slate-400">No articles found</p>
        </Card>
      )}
    </div>
  )
}
