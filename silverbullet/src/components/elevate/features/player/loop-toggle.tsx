"use client"

import React from "react"
import { Repeat } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface LoopToggleProps {
  isLooping: boolean
  onToggle: () => void
  className?: string
}

export function LoopToggle({ isLooping, onToggle, className }: LoopToggleProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300",
        isLooping
          ? "bg-primary/20 border-primary/30 text-primary shadow-[0_0_10px_rgba(212,175,55,0.3)]"
          : "border-white/10 bg-black/20 text-white/50 hover:bg-black/40 hover:text-white",
        className
      )}
      aria-label="Toggle Loop"
    >
      <Repeat className="h-4 w-4" />

      {isLooping && (
        <motion.div
          layoutId="loop-dot"
          className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary"
        />
      )}
    </motion.button>
  )
}
