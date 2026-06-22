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
