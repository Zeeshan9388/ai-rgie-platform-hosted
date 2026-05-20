'use client'

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileUp, File, Download, Trash2, Search, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge-enhanced"

interface DocumentFile {
  id: string
  name: string
  type: "pdf" | "image" | "doc"
  size: string
  uploadedBy: string
  uploadedAt: string
  ocrStatus: "pending" | "processing" | "complete" | "failed"
  pages?: number
}

interface DocumentLibraryProps {
  documents?: DocumentFile[]
  onUpload?: (files: File[]) => Promise<void>
}

export function DocumentLibrary({ documents = [], onUpload }: DocumentLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [selectedDocs, setSelectedDocs] = useState<string[]>([])

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    setIsUploading(true)
    try {
      if (onUpload) {
        await onUpload(files)
      }
    } finally {
      setIsUploading(false)
    }
  }

  const getOcrStatusColor = (status: string) => {
    switch (status) {
      case "complete":
        return "success"
      case "processing":
        return "warning"
      case "pending":
        return "secondary"
      case "failed":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const filteredDocs = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Documents</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter size={16} />
              Filter
            </Button>
            <label>
              <Button asChild size="sm" className="gap-2 bg-emerald-500 hover:bg-emerald-600">
                <span>
                  <FileUp size={16} />
                  Upload
                </span>
              </Button>
              <input
                type="file"
                multiple
                onChange={handleFileSelect}
                disabled={isUploading}
                className="hidden"
                accept=".pdf,.jpg,.png,.doc,.docx"
              />
            </label>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-800/50 border-white/10"
          />
        </div>
      </div>

      {/* Documents List */}
      <ScrollArea className="flex-1">
        <div className="space-y-2 pr-4">
          {isUploading && (
            <div className="flex items-center justify-center py-8">
              <div className="text-center space-y-3">
                <Spinner size="lg" />
                <p className="text-sm text-slate-400">Uploading documents...</p>
              </div>
            </div>
          )}

          {!isUploading && filteredDocs.length === 0 && (
            <div className="flex items-center justify-center py-12 text-center">
              <div className="space-y-3">
                <File className="mx-auto text-slate-600" size={48} />
                <div>
                  <p className="text-slate-400">No documents yet</p>
                  <p className="text-xs text-slate-500">Upload your first document to get started</p>
                </div>
              </div>
            </div>
          )}

          {!isUploading &&
            filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 transition cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedDocs.includes(doc.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedDocs([...selectedDocs, doc.id])
                    } else {
                      setSelectedDocs(selectedDocs.filter((id) => id !== doc.id))
                    }
                  }}
                  className="h-4 w-4 rounded"
                />

                <File
                  size={20}
                  className={doc.type === "pdf" ? "text-red-500" : "text-blue-500"}
                />

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{doc.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">{doc.size}</span>
                    {doc.pages && <span className="text-xs text-slate-400">• {doc.pages} pages</span>}
                    <Badge variant={getOcrStatusColor(doc.ocrStatus)} className="text-xs">
                      {doc.ocrStatus}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {doc.uploadedBy} • {doc.uploadedAt}
                  </p>
                </div>

                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download size={16} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            ))}
        </div>
      </ScrollArea>

      {/* Bulk Actions */}
      {selectedDocs.length > 0 && (
        <div className="flex items-center justify-between p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
          <span className="text-sm text-emerald-300">{selectedDocs.length} selected</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setSelectedDocs([])}>
              Clear
            </Button>
            <Button size="sm" variant="destructive">
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
