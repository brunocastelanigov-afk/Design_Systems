"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface SubtitleDisplayProps {
  text: string
  className?: string
}

export const SubtitleDisplay = ({ text, className }: SubtitleDisplayProps) => {
  return (
    <div
      className={cn(
        "flex min-h-[100px] w-full flex-1 shrink items-center justify-center",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={text}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="px-4 text-center font-display text-2xl font-medium leading-relaxed text-white drop-shadow-lg md:text-4xl"
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
