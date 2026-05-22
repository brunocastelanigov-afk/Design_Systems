"use client"

import React from "react"
import { Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { getGreeting } from "@/lib/greeting"
import { StreakCounter } from "@/components/elevate/features/gamification/streak-counter"

interface HeaderHomeProps {
  className?: string
  userName?: string
  streakDays?: number
  onSettingsClick?: () => void
}

export function HeaderHome({ 
  className, 
  userName = "User", 
  streakDays = 12,
  onSettingsClick 
}: HeaderHomeProps) {
  const greetingBase = getGreeting()
  const greeting = `${greetingBase}, ${userName}`

  return (
    <header
      className={cn(
        "flex w-full items-center justify-between px-6 py-4 transition-colors duration-300",
        "bg-gradient-to-b from-black/80 to-transparent",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-primary" /> {/* Placeholder for AppLogo */}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-xl font-bold tracking-wide text-white"
          >
            Elevate
          </motion.span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="ml-8 text-sm text-white/60"
        >
          {greeting}
        </motion.p>
      </div>

      <div className="flex items-center gap-4">
        <StreakCounter days={streakDays} isActive={streakDays > 0} />
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onSettingsClick}
          className="rounded-full border border-white/10 bg-white/5 p-2 text-text-primary backdrop-blur-sm transition-colors hover:bg-white/10"
          aria-label="Settings"
        >
          <Settings className="h-5 w-5" />
        </motion.button>
      </div>
    </header>
  )
}
