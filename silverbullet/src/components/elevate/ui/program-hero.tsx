"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Play } from "lucide-react"

interface ProgramHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle: string
  progress: number
  totalDays: number
  currentDay: number
  imageSrc?: string
  activeLabel?: string
  progressText?: string
  variant?: "purple" | "green" | "gold"
  daysLabel?: string
  onPlay?: () => void
}

export function ProgramHero({
  title,
  subtitle,
  totalDays,
  currentDay,
  imageSrc,
  activeLabel = "Active Program",
  variant = "purple",
  daysLabel = "days",
  onPlay,
  className,
  ...props
}: ProgramHeroProps) {
  const getGradient = (variant: string) => {
    switch (variant) {
      case "green":
        return "from-teal-900/50 via-emerald-900/40 to-black"
      case "gold":
        return "from-yellow-900/50 via-amber-900/40 to-black"
      case "purple":
      default:
        return "from-indigo-900/50 via-purple-900/40 to-black"
    }
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-white/10 bg-gray-900",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 z-0">
        {imageSrc ? (
          <img src={imageSrc} alt="" className="h-full w-full object-cover opacity-40" />
        ) : (
          <div className={cn("h-full w-full bg-gradient-to-br", getGradient(variant))} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col gap-8 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
            {activeLabel}
          </div>
          <div className="flex items-center gap-1.5 text-white">
            <span className="text-lg font-bold">{currentDay}</span>
            <span className="text-white/50">/</span>
            <span className="text-sm text-white/60">{totalDays} {daysLabel}</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <h2 className="mb-1 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="text-sm text-white/60">{subtitle}</p>
          </div>
          <button
            onClick={onPlay}
            className="group flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </button>
        </div>
      </div>
    </div>
  )
}
