"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, LucideIcon } from "lucide-react"
import { BadgeCard } from "./badge-card"

interface BadgeUnlockAnimationProps {
  isOpen: boolean
  onClose: () => void
  badge: {
    name: string
    description: string
    icon: LucideIcon
  }
}

export function BadgeUnlockAnimation({ isOpen, onClose, badge }: BadgeUnlockAnimationProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 15, stiffness: 200 }}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-3xl border border-white/20 bg-gray-950/90 p-8 text-center shadow-2xl"
          >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_70%)] opacity-20" />

            <h2 className="mb-2 text-2xl font-bold text-white drop-shadow-md">New Achievement!</h2>
            <p className="mb-8 text-sm text-white/60">You've just unlocked a new milestone.</p>

            <div className="mx-auto mb-8 flex justify-center">
              <div className="scale-125">
                <BadgeCard
                  name={badge.name}
                  description={badge.description}
                  icon={badge.icon}
                  isUnlocked={true}
                  unlockedDate={new Date()}
                  className="pointer-events-none border-0 bg-transparent shadow-none"
                />
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full rounded-full bg-white py-3 text-sm font-bold text-black transition-transform hover:bg-gray-200 active:scale-95"
            >
              Fantastic!
            </button>

            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-white/40 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
