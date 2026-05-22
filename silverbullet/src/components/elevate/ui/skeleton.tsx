"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rectangular" | "circular" | "text"
  animation?: "shimmer" | "pulse" | "none"
  width?: number | string
  height?: number | string
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    { className, variant = "rectangular", animation = "shimmer", width, height, style, ...props },
    ref
  ) => {
    const baseClasses = cn(
      "relative overflow-hidden bg-white/5",
      variant === "circular" && "rounded-full",
      variant === "rectangular" && "rounded-xl",
      variant === "text" && "rounded-md",
      animation === "pulse" && "animate-pulse",
      animation === "shimmer" &&
      "before:content-[''] before:absolute before:inset-0 before:-translate-x-full before:animate-shimmer before:bg-gradient-to-r before:from-transparent before:via-primary/10 before:to-transparent",
      className
    )

    const sizeStyles: React.CSSProperties = {
      width: typeof width === "number" ? `${width}px` : width,
      height: typeof height === "number" ? `${height}px` : height,
      ...style,
    }

    return <div ref={ref} className={baseClasses} style={sizeStyles} {...props} />
  }
)
Skeleton.displayName = "Skeleton"

const SkeletonCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { variant?: "vertical" | "horizontal" }
>(({ className, variant = "vertical", ...props }, ref) => {
  const isVertical = variant === "vertical"

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-xl bg-white/5 p-2 ring-1 ring-white/10",
        isVertical ? "flex flex-col gap-3" : "flex flex-row items-center gap-4 pr-4",
        className
      )}
      {...props}
    >
      <Skeleton
        variant="rectangular"
        className={cn("shrink-0", isVertical ? "aspect-[4/3] w-full" : "aspect-square h-20 w-20")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton variant="text" height={20} width="80%" />
        <Skeleton variant="text" height={14} width="60%" />
        {isVertical && <Skeleton variant="text" height={12} width="40%" />}
      </div>
    </div>
  )
})
SkeletonCard.displayName = "SkeletonCard"

const SkeletonDailyCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-white/5 sm:aspect-[2/1]",
        className
      )}
      {...props}
    >
      <Skeleton className="absolute inset-0 rounded-3xl" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <Skeleton variant="text" width={100} height={28} className="rounded-full" />
          <Skeleton variant="circular" width={40} height={40} />
        </div>
        <div className="flex max-w-lg flex-col gap-4">
          <div className="space-y-2">
            <Skeleton variant="text" width="70%" height={32} />
            <Skeleton variant="text" width="40%" height={20} />
          </div>
          <Skeleton variant="rectangular" width={160} height={48} className="rounded-full" />
        </div>
      </div>
    </div>
  )
)
SkeletonDailyCard.displayName = "SkeletonDailyCard"

export { Skeleton, SkeletonCard, SkeletonDailyCard }
