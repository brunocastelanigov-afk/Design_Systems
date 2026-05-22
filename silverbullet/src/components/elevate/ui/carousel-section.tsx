"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { SectionHeader } from "./section-header"
import { ScrollView } from "./scroll-view"

interface CarouselSectionProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

export function CarouselSection({
  title,
  subtitle,
  children,
  className,
  contentClassName,
}: CarouselSectionProps) {
  return (
    <div className={cn("space-y-4 py-4", className)}>
      {(title || subtitle) && (
        <div className="px-4 md:px-8">
          <SectionHeader title={title || ""} subtitle={subtitle} />
        </div>
      )}

      <ScrollView
        orientation="horizontal"
        snap="mandatory"
        className={cn("scroll-pl-4 gap-4 px-4 pb-4 pt-2 md:px-8", contentClassName)}
      >
        {children}
      </ScrollView>
    </div>
  )
}
