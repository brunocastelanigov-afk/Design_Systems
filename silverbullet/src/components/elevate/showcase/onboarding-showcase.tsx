"use client"

import React, { useState } from "react"
import { WelcomeStep } from "@/components/elevate/features/onboarding/welcome-step"
import { MethodologyStep } from "@/components/elevate/features/onboarding/methodology-step"
import { GoalStep } from "@/components/elevate/features/onboarding/goal-step"
import { CommitmentStep } from "@/components/elevate/features/onboarding/commitment-step"
import { PlayerPreviewStep } from "@/components/elevate/features/onboarding/player-preview-step"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/elevate/ui/button"
import { RotateCcw } from "lucide-react"

export function OnboardingShowcase() {
  const [step, setStep] = useState(1)
  const totalSteps = 5

  const handleNext = () => setStep((s) => Math.min(s + 1, totalSteps))
  const handleBack = () => setStep((s) => Math.max(s - 1, 1))
  const handleReset = () => setStep(1)

  const renderStep = () => {
    switch (step) {
      case 1:
        return <WelcomeStep onNext={handleNext} name="Design Curator" />
      case 2:
        return <MethodologyStep onNext={handleNext} onBack={handleBack} />
      case 3:
        return <GoalStep onNext={handleNext} onBack={handleBack} />
      case 4:
        return <CommitmentStep onNext={handleNext} />
      case 5:
        return <PlayerPreviewStep onFinish={handleReset} onBack={handleBack} />
      default:
        return null
    }
  }

  return (
    <div className="space-y-16 py-8 pb-32">
      <section className="mx-auto max-w-4xl text-center md:text-left">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex-1">
            <h1 className="mb-2 text-4xl font-bold italic">Elevate <span className="text-primary NOT-italic">Onboarding</span></h1>
            <p className="text-white/60">
              A psychological conversion funnel designed to build commitment and set intention before the first user session.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset} className="w-fit">
            <RotateCcw className="mr-2 h-4 w-4" /> Reset Flow
          </Button>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-4xl justify-center">
        <div className="w-full max-w-md">
           <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      <section className="mx-auto max-w-4xl rounded-2xl border border-white/5 bg-white/5 p-8">
        <h3 className="mb-4 text-xl font-bold">Flow Architecture</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-primary">01. Identification</h4>
            <p className="text-xs text-white/40">Personalized greeting and social proof validation to reduce initial friction.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-primary">02. Education</h4>
            <p className="text-xs text-white/40">Explaining the 21-day "why" to align expectations with the product methodology.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-primary">03. Intent Selection</h4>
            <p className="text-xs text-white/40">Active choice of objective to trigger the endowment effect and personalization.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-primary">04. Somatic Commitment</h4>
            <p className="text-xs text-white/40">Using haptic press-and-hold to physically seal the intention in the user's mind.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-primary">05. Implementation</h4>
            <p className="text-xs text-white/40">Immediate transition to the value proposition (the audio session) while in a high-commitment state.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
