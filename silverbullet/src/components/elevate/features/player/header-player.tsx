"use client"

import React from "react"
import { ChevronDown, ChevronLeft, Repeat } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

interface HeaderPlayerProps {
  title?: string
  subtitle?: string
  onCollapse?: () => void
  onMenuClick?: () => void
  loopMode?: 'infinite' | '10m' | '15m' | '30m' | '60m' | 'off'
  onLoopToggle?: () => void
  className?: string
  collapseVariant?: "collapse" | "back"
  isEmbedded?: boolean
}

export function HeaderPlayer({
  title = "Now Playing",
  subtitle,
  onCollapse,
  loopMode = 'infinite',
  onLoopToggle,
  className,
  collapseVariant = "collapse",
  isEmbedded = false,
}: HeaderPlayerProps) {
  const CollapseIcon = collapseVariant === "back" ? ChevronLeft : ChevronDown

  return (
    <header
      className={cn(
        isEmbedded ? "absolute" : "fixed",
        "left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-6 transition-all duration-300",
        "bg-gradient-to-b from-black/60 via-black/20 to-transparent",
        className
      )}
    >
      <motion.button
        whileHover={{ scale: 1.1, y: collapseVariant === "collapse" ? 2 : 0 }}
        whileTap={{ scale: 0.9 }}
        onClick={onCollapse}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white backdrop-blur-md hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        aria-label={collapseVariant === "back" ? "Go Back" : "Minimize Player"}
      >
        <CollapseIcon className="h-6 w-6" />
      </motion.button>

      <div className="flex flex-col items-center justify-center text-center">
        {subtitle && (
          <motion.span
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50"
          >
            {subtitle}
          </motion.span>
        )}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mx-4 max-w-[60vw] text-center text-sm font-semibold leading-tight text-white/90 md:max-w-md"
        >
          {title}
        </motion.span>
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          layout
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onLoopToggle}
          className={cn(
            "relative flex h-10 min-w-[40px] items-center justify-center overflow-hidden rounded-full border backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            loopMode !== 'off'
              ? "bg-white/10 border-white/20 text-white shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              : "border-white/5 bg-black/20 text-white/50 hover:bg-black/40 hover:text-white"
          )}
          aria-label="Toggle Loop"
        >
          <div className="flex items-center justify-center px-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={loopMode}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-center justify-center"
              >
                {loopMode === 'infinite' && <Repeat className="h-5 w-5" />}
                {loopMode === 'off' && <Repeat className="h-5 w-5 opacity-50" />}
                {loopMode !== 'infinite' && loopMode !== 'off' && (
                  <span className="text-xs font-bold leading-none tracking-wide">{loopMode}</span>
                )}
              </motion.div>
            </AnimatePresence>
            {loopMode !== 'off' && (
              <motion.div
                layoutId="active-loop-dot"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute bottom-1.5 h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              />
            )}
          </div>
        </motion.button>
      </div>
    </header>
  )
}
