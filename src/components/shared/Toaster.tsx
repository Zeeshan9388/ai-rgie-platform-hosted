'use client'

import React from "react"
import { Toaster as SonnerToaster } from "sonner"
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Toaster() {
  return (
    <SonnerToaster
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNameFunction: (state) =>
          cn(
            "group toast group-[.toaster]:bg-slate-900/90 group-[.toaster]:text-slate-100 group-[.toaster]:border-white/10 group-[.toaster]:shadow-lg",
            state.type === "error" && "group-[.toaster]:bg-red-500/20 group-[.toaster]:text-red-100",
            state.type === "success" && "group-[.toaster]:bg-emerald-500/20 group-[.toaster]:text-emerald-100",
            state.type === "loading" && "group-[.toaster]:bg-blue-500/20 group-[.toaster]:text-blue-100"
          ),
      }}
    />
  )
}

export function notify() {
  return {
    success: (message: string) => {
      // Success notification logic
    },
    error: (message: string) => {
      // Error notification logic
    },
    info: (message: string) => {
      // Info notification logic
    },
    warning: (message: string) => {
      // Warning notification logic
    },
  }
}
