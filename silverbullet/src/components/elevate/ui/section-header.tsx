import React from "react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionHeader({ title, subtitle, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h2 className="mb-2 font-display text-2xl font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-white/60">{subtitle}</p>}
      <div className="mt-4 h-px w-16 bg-gradient-to-r from-primary to-transparent" />
    </div>
  )
}
