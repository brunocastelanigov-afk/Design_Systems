"use client"

import React, { useState, useEffect } from "react"
import { StepContainer } from "./step-container"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MethodologyStepProps {
  onNext: () => void
  onBack: () => void
}

interface PhaseCardProps {
  phase: number
  days: string
  title: string
  description: string
  isActive?: boolean
}

const PhaseCard: React.FC<PhaseCardProps> = ({ phase, days, title, description, isActive }) => (
  <div
    className={cn(
      "relative rounded-xl border p-4 transition-all duration-300",
      isActive
        ? "border-primary/30 bg-primary/5 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
        : "border-white/5 bg-white/5 backdrop-blur-sm"
    )}
  >
    {isActive && (
      <motion.div
        className="absolute inset-0 rounded-xl bg-primary/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    )}
    <div className="relative z-10 flex items-start gap-4">
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300",
          isActive
            ? "bg-primary text-black"
            : "bg-white/10 text-white/40"
        )}
      >
        <span className="font-display text-sm font-bold">{phase}</span>
      </div>
      <div className="flex-1">
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-wider transition-colors duration-300",
            isActive ? "text-primary" : "text-white/20"
          )}
        >
          {days}
        </span>
        <h4
          className={cn(
            "mt-1 font-display font-semibold transition-colors duration-300",
            isActive ? "text-white" : "text-white/60"
          )}
        >
          {title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-white/40">
          {description}
        </p>
      </div>
    </div>
  </div>
)

const dict = {
  methodology: {
    title: "The 21-Day Protocol",
    subtitle: "Our methodology is based on neural plasticity, requiring 21 days of consistent stimulation to rewire subconscious patterns.",
    phase1: { days: "Days 1-7", title: "Awareness", desc: "Identifying and surfacing limiting beliefs buried in the subconscious." },
    phase2: { days: "Days 8-14", title: "Reprogramming", desc: "Introducing new neural pathways through audio stimulation and repetition." },
    phase3: { days: "Days 15-21", title: "Integration", desc: "Solidifying the new mindset until it becomes your default behavior." },
  }
}

export const MethodologyStep: React.FC<MethodologyStepProps> = ({ onNext, onBack }) => {
  const [activePhase, setActivePhase] = useState(1)

  useEffect(() => {
    const timer1 = setTimeout(() => setActivePhase(2), 2300)
    const timer2 = setTimeout(() => setActivePhase(3), 3200)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const t = (path: string) => {
    const keys = path.split('.')
    let result: any = dict.methodology
    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key]
      }
    }
    return typeof result === 'string' ? result : path
  }

  const phases = [
    { phase: 1, days: t("phase1.days"), title: t("phase1.title"), description: t("phase1.desc") },
    { phase: 2, days: t("phase2.days"), title: t("phase2.title"), description: t("phase2.desc") },
    { phase: 3, days: t("phase3.days"), title: t("phase3.title"), description: t("phase3.desc") },
  ]

  return (
    <StepContainer
      onNext={onNext}
      onBack={onBack}
      title={t("title")}
      subtitle={t("subtitle")}
      currentStep={2}
      totalSteps={5}
      buttonDelay={3.2}
    >
      <div className="-mt-4 flex flex-col items-center space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 shadow-[0_0_30px_rgba(212,175,55,0.1)]"
        >
           <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin-slow" />
           <div className="absolute h-4 w-4 rounded-full bg-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="w-full space-y-3"
        >
          {phases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + index * 0.9, duration: 0.5 }}
            >
              <PhaseCard {...phase} isActive={activePhase === phase.phase} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </StepContainer>
  )
}
