"use client"

import React from "react"
import { ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface HeaderPageProps {
  title: string
  onBack?: () => void
  rightAction?: React.ReactNode
  className?: string
}

export function HeaderPage({ title, onBack, rightAction, className }: HeaderPageProps) {
  return (
    <header
      className={cn(
        "flex h-16 w-full items-center justify-between border-b border-white/5 bg-black/80 px-4 backdrop-blur-md",
        className
      )}
    >
      <motion.button
        whileHover={{ x: -2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onBack?.()}
        className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-white/5 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        aria-label="Go back"
      >
        <ChevronLeft className="h-6 w-6" />
      </motion.button>

      <h1 className="absolute left-1/2 top-1/2 max-w-[60%] -translate-x-1/2 -translate-y-1/2 truncate font-display text-lg font-semibold text-text-primary">
        {title}
      </h1>

      <div className="flex w-10 items-center justify-center">{rightAction}</div>
    </header>
  )
}
