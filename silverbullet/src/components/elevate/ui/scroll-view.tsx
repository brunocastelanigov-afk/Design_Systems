"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

interface ScrollViewProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal"
  hideScrollbar?: boolean
  snap?: "none" | "mandatory" | "proximity"
  children: React.ReactNode
}

export const ScrollView = forwardRef<HTMLDivElement, ScrollViewProps>(
  (
    {
      className,
      orientation = "vertical",
      hideScrollbar = true,
      snap = "none",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "vertical"
            ? "h-full flex-col overflow-y-auto"
            : "w-full flex-row overflow-x-auto",
          hideScrollbar && "scrollbar-hide",
          snap === "mandatory" &&
            (orientation === "vertical" ? "snap-y snap-mandatory" : "snap-x snap-mandatory"),
          snap === "proximity" &&
            (orientation === "vertical" ? "snap-y snap-proximity" : "snap-x snap-proximity"),
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

ScrollView.displayName = "ScrollView"
