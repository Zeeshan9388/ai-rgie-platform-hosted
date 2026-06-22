'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { Sparkles } from 'lucide-react'

export function WelcomeMessage() {
  const { user } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const firstName = user?.full_name?.split(' ')[0] || 'User'

  if (!mounted) {
    return null
  }

  return (
    <div className="flex items-start sm:items-center gap-3 mb-6">
      <Sparkles size={20} className="text-emerald-400 flex-shrink-0 mt-1 sm:mt-0" />
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 break-words">
           <span className="text-emerald-400">Hello {firstName}</span>
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">Welcome back to RGIE Platform</p>
      </div>
    </div>
  )
}
