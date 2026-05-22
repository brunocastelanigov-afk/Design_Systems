"use client"

import React from "react"
import { motion } from "framer-motion"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/elevate/ui/button"
import { ProgressBarSegmented } from "@/components/elevate/ui/progress-bar-segmented"
import { Heading } from "@/components/elevate/ui/heading"
import { Text } from "@/components/elevate/ui/text"
import { BackgroundParticles } from "@/components/elevate/ui/background-particles"

interface StepContainerProps {
  children: React.ReactNode
  onNext?: () => void
  onBack?: () => void
  nextLabel?: string
  showNext?: boolean
  showBack?: boolean
  isNextDisabled?: boolean
  title?: string
  subtitle?: string
  currentStep?: number
  totalSteps?: number
  buttonDelay?: number
}

export const StepContainer: React.FC<StepContainerProps> = ({
  children,
  onNext,
  onBack,
  nextLabel = "Continue",
  showNext = true,
  showBack = true,
  isNextDisabled = false,
  title,
  subtitle,
  currentStep = 1,
  totalSteps = 5,
  buttonDelay = 0.2,
}) => {
  return (
    <div className="relative mx-auto flex min-h-[80vh] w-full max-w-md flex-col items-center justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 shadow-2xl">
      <BackgroundParticles />

      <div className="z-10 flex w-full flex-1 flex-col">
        {/* Header with Progress Bar and Back Button */}
        <div className="mb-6 flex h-14 items-center gap-4">
          {showBack && onBack ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="shrink-0 text-text-secondary hover:bg-white/5 hover:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
          ) : (
            <div className="w-10 shrink-0" />
          )}
          
          <div className="flex-1">
            <ProgressBarSegmented totalSteps={totalSteps} currentStep={currentStep} />
          </div>
          <div className="w-10 shrink-0" />
        </div>

        <div className="flex flex-1 flex-col">
          {(title || subtitle) && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 space-y-3 text-center"
            >
              {title && (
                <Heading variant="h2" className="text-primary">
                  {title}
                </Heading>
              )}
              {subtitle && (
                <Text
                  variant="body-lg"
                  className="leading-relaxed text-text-secondary"
                >
                  {subtitle}
                </Text>
              )}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ delay: 0.15, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            {children}
          </motion.div>
        </div>
      </div>

      {showNext && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: buttonDelay, duration: 0.4 }}
          className="z-10 w-full pb-4 pt-6"
        >
          <Button
            onClick={onNext}
            disabled={isNextDisabled}
            className="h-12 w-full rounded-full bg-primary text-lg font-semibold text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            size="lg"
          >
            {nextLabel}
          </Button>
        </motion.div>
      )}
    </div>
  )
}
