"use client"

import React from "react"
import { StepContainer } from "./step-container"
import { SocialProofBadge } from "./social-proof-badge"
import { Users, TrendingUp, Award } from "lucide-react"
import { motion } from "framer-motion"
import { AppLogo } from "@/components/elevate/ui/app-logo"

interface WelcomeStepProps {
  onNext: () => void
  name?: string
}

const dict = {
  welcome: {
    button: "Let's Start",
    title: "Welcome, {name}",
    proof: {
      users: "Active Seekers",
      positive: "Success Rate",
      science_stat: "Neural Based",
      science: "Proven Methods",
    }
  }
}

export const WelcomeStep: React.FC<WelcomeStepProps> = ({ onNext, name = "Explorer" }) => {
  const t = (path: string, params?: Record<string, string>) => {
    const keys = path.split('.')
    let result: any = dict.welcome
    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key]
      }
    }
    let str = typeof result === 'string' ? result : path
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        str = str.replace(`{${key}}`, value)
      })
    }
    return str
  }

  return (
    <StepContainer
      onNext={onNext}
      showBack={false}
      nextLabel={t("button")}
      currentStep={1}
      totalSteps={5}
      buttonDelay={3.3}
    >
      <div className="flex flex-col items-center justify-center space-y-8 py-2">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <AppLogo size="lg" showPulse showText />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white">
            {t("title", { name })}
          </h2>
        </motion.div>

        <div className="flex w-full max-w-sm flex-col gap-3">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <SocialProofBadge icon={<Users size={18} />} stat="20K+" label={t("proof.users")} />
          </motion.div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.1, duration: 0.6 }}
          >
            <SocialProofBadge
              icon={<TrendingUp size={18} />}
              stat="98.3%"
              label={t("proof.positive")}
            />
          </motion.div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.7, duration: 0.6 }}
          >
            <SocialProofBadge
              icon={<Award size={18} />}
              stat={t("proof.science_stat")}
              label={t("proof.science")}
            />
          </motion.div>
        </div>
      </div>
    </StepContainer>
  )
}
