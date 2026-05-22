"use client"

import React from "react"
import { Volume2, Volume1, VolumeX } from "lucide-react"
import { Slider } from "@/components/elevate/ui/slider"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface VolumeSliderProps {
  value: number // 0 to 100
  onChange: (value: number) => void
  className?: string
  vertical?: boolean
}

export const VolumeSlider = React.memo(function VolumeSlider({
  value,
  onChange,
  className,
  vertical = false,
}: VolumeSliderProps) {
  const VolumeIcon = value === 0 ? VolumeX : value < 50 ? Volume1 : Volume2
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <div
      className={cn(
        "group flex items-center gap-3",
        vertical ? "flex-col-reverse" : "flex-row",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        onClick={() => onChange(value === 0 ? 50 : 0)}
        aria-label={value === 0 ? "Unmute" : "Mute"}
        className="text-white/70 transition-colors hover:text-white focus-visible:rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <VolumeIcon className="h-5 w-5" />
      </button>

      <motion.div
        initial={false}
        animate={{
          width: vertical ? "auto" : isHovered ? 100 : 80,
          height: vertical ? (isHovered ? 120 : 100) : "auto",
          opacity: 1,
        }}
        className={cn(
          "relative flex items-center justify-center",
          vertical ? "h-24 py-2" : "w-24 px-2"
        )}
      >
        <Slider
          value={[value]}
          max={100}
          step={1}
          onValueChange={(vals) => onChange(vals[0])}
          aria-label="Volume"
          orientation={vertical ? "vertical" : "horizontal"}
          className={vertical ? "h-full w-4 flex-col" : "h-4 w-full"}
        />
      </motion.div>
    </div>
  )
})
