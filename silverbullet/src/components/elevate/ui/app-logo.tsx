"use client"

import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AppLogoProps {
  size?: "sm" | "md" | "lg"
  showPulse?: boolean
  showText?: boolean
  className?: string
}

export function AppLogo({ size = "md", showPulse = false, showText = false, className }: AppLogoProps) {
  const sizes = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-20 w-20",
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative">
        {showPulse && (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={cn("absolute inset-0 rounded-full bg-primary", sizes[size])}
          />
        )}
        <div
          className={cn(
            "relative flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 shadow-lg",
            sizes[size]
          )}
        >
          <div className="h-1/2 w-1.5 rounded-full bg-black/80" />
        </div>
      </div>
      {showText && (
        <span className={cn("font-display font-bold tracking-tight text-white", 
          size === "lg" ? "text-3xl" : size === "md" ? "text-xl" : "text-lg")}>
          Elevate
        </span>
      )}
    </div>
  )
}
