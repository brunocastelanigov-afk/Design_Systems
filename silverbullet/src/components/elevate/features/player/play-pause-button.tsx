"use client"

import React from "react"
import { Play, Pause } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface PlayPauseButtonProps {
  isPlaying: boolean
  onToggle: () => void
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-20 h-20",
}

const iconSizes = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-7 h-7",
  xl: "w-9 h-9",
}

export const PlayPauseButton = React.memo(function PlayPauseButton({
  isPlaying,
  onToggle,
  size = "md",
  className,
}: PlayPauseButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={cn(
        "group relative flex items-center justify-center rounded-full bg-white text-black shadow-lg transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]",
        sizeClasses[size],
        className
      )}
      aria-label={isPlaying ? "Pause" : "Play"}
    >
      <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />

      <AnimatePresence mode="wait" initial={false}>
        {isPlaying ? (
          <motion.div
            key="pause"
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
            transition={{ duration: 0.2 }}
          >
            <Pause className={cn("fill-current", iconSizes[size])} />
          </motion.div>
        ) : (
          <motion.div
            key="play"
            initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: -45 }}
            transition={{ duration: 0.2 }}
          >
            <Play className={cn("ml-1 fill-current", iconSizes[size])} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
})
