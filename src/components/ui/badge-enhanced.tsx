import * as React from "react"
import { VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "secondary" | "destructive" | "success" | "outline" | "warning"
  }
>(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "border-transparent bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    secondary:
      "border-transparent bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
    destructive:
      "border-transparent bg-red-500/10 text-red-700 dark:text-red-400",
    success:
      "border-transparent bg-green-500/10 text-green-700 dark:text-green-400",
    outline: "text-foreground",
    warning:
      "border-transparent bg-amber-500/10 text-amber-700 dark:text-amber-400",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
})
Badge.displayName = "Badge"

export { Badge }
