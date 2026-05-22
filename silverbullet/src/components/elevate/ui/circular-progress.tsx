"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CircularProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  showLabel?: boolean
  label?: string
  sublabel?: string
  color?: "brand" | "secondary" | "success" | "warning"
}

export function CircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  showLabel = true,
  label,
  sublabel,
  color = "brand",
  className,
  ...props
}: CircularProgressProps) {
  const [displayValue, setDisplayValue] = React.useState(0)

  React.useEffect(() => {
    const progress = Math.min(Math.max(value, 0), max)
    setDisplayValue(Math.round((progress / max) * 100))
  }, [value, max])

  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const progress = Math.min(Math.max(value, 0), max)
  const offset = circumference - (progress / max) * circumference

  const colorMap = {
    brand: "text-primary stroke-primary",
    secondary: "text-secondary stroke-secondary",
    success: "text-green-500 stroke-green-500",
    warning: "text-amber-500 stroke-amber-500",
  }

  return (
    <div
      role="progressbar"
      aria-valuenow={displayValue}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="rotate-[-90deg] transform"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/10"
        />
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          className={cn(colorMap[color])}
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold tabular-nums text-white drop-shadow-md">
            {label ?? `${displayValue}%`}
          </span>
          {sublabel && (
            <span className="mt-1 text-xs font-medium uppercase tracking-wider text-white/60">
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
