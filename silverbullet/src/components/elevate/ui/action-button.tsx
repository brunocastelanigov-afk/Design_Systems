"use client"

import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface ActionButtonProps {
  icon: LucideIcon
  label?: string
  onClick?: () => void
  isActive?: boolean
  activeColor?: string
  disabled?: boolean
  className?: string
  "aria-label"?: string
  size?: "default" | "lg"
  iconSize?: "sm" | "default" | "lg"
}

export const ActionButton = React.memo(function ActionButton({
  icon: Icon,
  label,
  onClick,
  isActive = false,
  activeColor = "text-primary",
  className,
  disabled,
  "aria-label": ariaLabel,
  size = "default",
  iconSize,
}: ActionButtonProps) {
  const sizeClasses = {
    default: "h-12 w-12",
    lg: "h-16 w-16",
  }

  const iconSizeClasses = {
    sm: "h-6 w-6",
    default: "h-5 w-5",
    lg: "h-7 w-7",
  }

  const resolvedIconSize = iconSize || size

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || label}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "group flex items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        sizeClasses[size],
        isActive && activeColor && !activeColor.includes("bg-") && activeColor,
        isActive && "text-opacity-100",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full border border-white/5 backdrop-blur-sm transition-colors",
          size === "lg" ? "p-3" : "p-2",
          isActive ? "bg-white text-black" : "bg-white/5 hover:bg-white/10"
        )}
      >
        <Icon className={cn(iconSizeClasses[resolvedIconSize])} />
      </div>
    </motion.button>
  )
})
