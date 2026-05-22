"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, X } from "lucide-react"
import Image from "next/image"

interface MiniPlayerProps {
  isVisible: boolean
  isPlaying: boolean
  title: string
  description?: string
  progress: number // 0-100 percentage
  onTogglePlay: () => void
  onClose: () => void
  onExpand: () => void
  imageSrc?: string
}

export const MiniPlayer = React.memo(function MiniPlayer({
  isVisible,
  isPlaying,
  title,
  description,
  progress,
  onTogglePlay,
  onClose,
  onExpand,
  imageSrc,
}: MiniPlayerProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          onClick={onExpand}
          className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-4 right-4 z-40 flex cursor-pointer items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-black/60 p-2 pl-3 shadow-2xl backdrop-blur-xl hover:bg-black/70"
        >
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/20">
            <motion.div className="h-full bg-primary" style={{ width: `${progress}%` }} />
          </div>

          <div className="flex flex-1 items-center gap-3 overflow-hidden">
            <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-800">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-indigo-500 to-purple-600" />
              )}
            </div>

            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm font-semibold text-white">{title}</span>
              {description && <span className="truncate text-xs text-white/60">{description}</span>}
            </div>
          </div>

          <div className="flex items-center gap-2 pl-3" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={onTogglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-1 h-5 w-5 fill-current" />
              )}
            </button>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/50 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
})
