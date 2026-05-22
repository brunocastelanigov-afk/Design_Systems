"use client"

import * as React from "react"
import { Flame } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface StreakCounterProps {
  days: number
  isActive?: boolean
  label?: string
  className?: string
}

export function StreakCounter({ days, isActive = true, label = "days", className }: StreakCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all duration-300",
        isActive 
          ? "border-primary/20 bg-primary/10 text-primary shadow-[0_0_15px_rgba(212,175,55,0.1)]" 
          : "border-white/5 bg-white/5 text-white/40 grayscale",
        className
      )}
    >
      <div className="relative">
        <Flame className={cn("h-4 w-4", isActive && "animate-pulse")} fill={isActive ? "currentColor" : "none"} />
        {isActive && (
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 -z-10 rounded-full bg-primary/50 blur-sm"
          />
        )}
      </div>
      <div className="flex flex-col items-start leading-none">
        <span className="text-xs font-bold">{days}</span>
        <span className="text-[8px] uppercase tracking-tighter opacity-70">{label}</span>
      </div>
    </motion.div>
  )
}
