"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type BadgeGalleryProps = React.HTMLAttributes<HTMLDivElement>

export function BadgeGallery({ className, children, ...props }: BadgeGalleryProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
