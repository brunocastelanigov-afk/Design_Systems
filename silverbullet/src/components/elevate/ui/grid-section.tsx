"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { SectionHeader } from "./section-header"

interface GridSectionProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  columns?: 1 | 2 | 3 | 4
  gap?: "sm" | "md" | "lg"
  className?: string
}

export function GridSection({
  title,
  subtitle,
  children,
  columns = 2,
  gap = "md",
  className,
}: GridSectionProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 lg:grid-cols-4",
  }

  const gapSize = {
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-8",
  }

  return (
    <div className={cn("space-y-4 px-4 py-4 md:px-8", className)}>
      {(title || subtitle) && <SectionHeader title={title || ""} subtitle={subtitle} />}

      <div className={cn("grid", gridCols[columns], gapSize[gap])}>{children}</div>
    </div>
  )
}
