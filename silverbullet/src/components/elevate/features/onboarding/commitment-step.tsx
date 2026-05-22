"use client"

import React, { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Fingerprint, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProgressBarSegmented } from "@/components/elevate/ui/progress-bar-segmented"
import { Text } from "@/components/elevate/ui/text"

interface CommitmentStepProps {
  onNext: () => void
}

const CommitmentItem: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-3">
    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
      <Check size={14} className="text-primary" />
    </div>
    <span className="text-sm font-medium text-white">{text}</span>
  </div>
)

const dict = {
  commitment: {
    title: "Seal Your Intention",
    subtitle: "Transformation requires total presence. Commit to this journey with a physical gesture.",
    item1: "I will dedicate 15 minutes daily.",
    item2: "I will maintain focus without distraction.",
    item3: "I am open to subconscious change.",
    holding: "Hold to Commit...",
    instruction: "Place thumb here",
  }
}

export const CommitmentStep: React.FC<CommitmentStepProps> = ({ onNext }) => {
  const [isPressing, setIsPressing] = useState(false)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const handleTouchStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    setIsPressing(true)

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          onNext()
          return 100
        }
        return prev + 4
      })
    }, 50)
  }

  const handleTouchEnd = () => {
    setIsPressing(false)
    setProgress(0)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  const t = (path: string) => {
    const keys = path.split('.')
    let result: any = dict.commitment
    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key]
      }
    }
    return typeof result === 'string' ? result : path
  }

  const commitments = [t("item1"), t("item2"), t("item3")]

  return (
    <div className="relative mx-auto flex min-h-[80vh] w-full max-w-md flex-col items-center justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 shadow-2xl">
      <div className="pointer-events-none absolute left-[-20%] top-[-20%] h-[60%] w-[140%] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05),transparent_70%)]" />

      <div className="z-10 flex w-full flex-1 flex-col">
        <div className="mb-6 flex h-14 items-center">
          <div className="w-10 shrink-0" />
          <div className="flex-1">
            <ProgressBarSegmented totalSteps={5} currentStep={4} />
          </div>
          <div className="w-10 shrink-0" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-1 flex-col items-center justify-center space-y-8 text-center"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <Fingerprint size={40} className="text-white/40" />
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl font-bold tracking-tight text-primary">
              {t("title")}
            </h2>
            <p className="px-4 text-sm font-medium leading-relaxed text-white/60">
              {t("subtitle")}
            </p>
          </div>

          <div className="w-full space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-md">
            {commitments.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.4, duration: 0.5 }}
              >
                <CommitmentItem text={item} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="z-10 flex flex-col items-center gap-4 py-8"
      >
        <div
          className="relative flex h-24 w-24 cursor-pointer touch-none select-none items-center justify-center rounded-full"
          onMouseDown={handleTouchStart}
          onMouseUp={handleTouchEnd}
          onMouseLeave={handleTouchEnd}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <svg className="absolute inset-0 h-full w-full -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="46"
              stroke="currentColor"
              strokeWidth="2"
              fill="transparent"
              className="text-white/10"
            />
            <circle
              cx="48"
              cy="48"
              r="46"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={289}
              strokeDashoffset={289 - (289 * progress) / 100}
              className="text-primary transition-all duration-75 ease-linear"
            />
          </svg>

          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 backdrop-blur-md",
              isPressing
                ? "scale-95 bg-primary shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                : "bg-white/10 border border-white/10"
            )}
          >
            <Fingerprint
              size={32}
              className={cn(
                "transition-colors",
                isPressing ? "text-black" : "text-primary"
              )}
            />
          </div>
        </div>

        <Text
          variant="caption"
          className="animate-pulse font-display font-medium uppercase tracking-widest text-white/40"
        >
          {isPressing ? t("holding") : t("instruction")}
        </Text>
      </motion.div>
    </div>
  )
}
