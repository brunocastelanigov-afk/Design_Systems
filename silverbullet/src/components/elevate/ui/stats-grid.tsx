"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface StatItemProps {
  label: string
  value: string | number
  icon?: LucideIcon
  change?: string
  trend?: "up" | "down" | "neutral"
  comparisonText?: string
}

interface StatsGridProps extends React.HTMLAttributes<HTMLDivElement> {
  items: StatItemProps[]
}

export function StatsGrid({ items, className, ...props }: StatsGridProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4", className)} {...props}>
      {items.map((item, index) => (
        <StatCard key={index} {...item} index={index} />
      ))}
    </div>
  )
}

function StatCard({
  label,
  value,
  trend,
  change,
  comparisonText,
  index,
}: StatItemProps & { index: number }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-colors hover:bg-white/10"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-white/60">{label}</p>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums tracking-tight text-white">{value}</span>
      </div>

      {(trend || change) && (
        <div className="mt-2 flex items-center text-xs">
          <span
            className={cn(
              "font-medium tabular-nums",
              trend === "up" && "text-green-400",
              trend === "down" && "text-red-400",
              trend === "neutral" && "text-white/40"
            )}
          >
            {trend === "up" && "+"}
            {change}
          </span>
          {comparisonText && (
            <span className="ml-1.5 truncate text-white/40">{comparisonText}</span>
          )}
        </div>
      )}
    </div>
  )
}
