"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface SocialProofBadgeProps {
  icon: React.ReactNode
  stat: string
  label: string
  className?: string
}

export function SocialProofBadge({ icon, stat, label, className }: SocialProofBadgeProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md",
        className
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-bold text-white">{stat}</span>
        <span className="text-xs text-white/50">{label}</span>
      </div>
    </div>
  )
}
