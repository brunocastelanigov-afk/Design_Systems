"use client"

import React from "react"
import { SkipBack, SkipForward } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SkipButtonProps {
  direction: "prev" | "next"
  onClick?: () => void
  className?: string
  size?: "sm" | "md" | "lg"
}

export const SkipButton = React.memo(function SkipButton({
  direction,
  onClick,
  className,
  size = "md",
}: SkipButtonProps) {
  const Icon = direction === "prev" ? SkipBack : SkipForward

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={cn(
        "flex items-center justify-center rounded-full text-white/70 transition-colors hover:text-white",
        sizeClasses[size],
        className
      )}
      aria-label={direction === "prev" ? "Previous" : "Next"}
    >
      <Icon className={cn("fill-current", iconSizes[size])} />
    </motion.button>
  )
})
