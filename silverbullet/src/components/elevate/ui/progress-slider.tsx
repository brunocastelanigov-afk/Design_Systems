"use client"

import React from "react"
import { Slider } from "@/components/elevate/ui/slider"
import { cn } from "@/lib/utils"

interface ProgressSliderProps {
  current: number // in seconds
  max: number // in seconds
  onSeek: (value: number) => void
  className?: string
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function ProgressSlider({ current, max, onSeek, className }: ProgressSliderProps) {
  const [localValue, setLocalValue] = React.useState<number | null>(null)

  const displayValue = localValue ?? current

  const handleValueChange = (values: number[]) => {
    setLocalValue(values[0])
  }

  const handleCommit = (values: number[]) => {
    setLocalValue(null)
    onSeek(values[0])
  }

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <Slider
        value={[displayValue]}
        max={max}
        step={1}
        onValueChange={handleValueChange}
        onValueCommit={handleCommit}
        className="w-full"
        aria-label="Seek Progress"
      />
      <div className="flex items-center justify-between font-mono text-xs font-medium tracking-wide text-white/50">
        <span>{formatTime(displayValue)}</span>
        <span>{formatTime(max)}</span>
      </div>
    </div>
  )
}
