"use client"

import React from "react"
import { StepContainer } from "./step-container"
import { SelectionCard } from "@/components/elevate/ui/selection-card"
import { TrendingUp, Activity, Heart, Users } from "lucide-react"
import { motion } from "framer-motion"

interface GoalStepProps {
  onNext: () => void
  onBack: () => void
  onObjectiveSelected?: (objective: string) => void
}

const dict = {
  goal: {
    title: "Your Master Objective",
    subtitle: "Select the primary area of your life you wish to transform in the next 21 days.",
    prosperity: { label: "Financial Abundance" },
    health: { label: "Physical Vitality" },
    peace: { label: "Mental Serenity" },
    relationships: { label: "Harmonious Connections" },
  }
}

export const GoalStep: React.FC<GoalStepProps> = ({ onNext, onBack, onObjectiveSelected }) => {
  const [selected, setSelected] = React.useState<string | null>(null)

  const t = (path: string) => {
    const keys = path.split('.')
    let result: any = dict.goal
    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key]
      }
    }
    return typeof result === 'string' ? result : path
  }

  const options = [
    { id: "prosperity", icon: TrendingUp },
    { id: "health", icon: Activity },
    { id: "peace", icon: Heart },
    { id: "relationships", icon: Users },
  ]

  const handleSelect = (id: string) => {
    setSelected(id)
    onObjectiveSelected?.(id)
  }

  return (
    <StepContainer
      onNext={onNext}
      onBack={onBack}
      title={t("title")}
      subtitle={t("subtitle")}
      isNextDisabled={!selected}
      currentStep={3}
      totalSteps={5}
      buttonDelay={1.0}
    >
      <div className="mt-4 w-full space-y-4">
        {options.map((option, index) => {
          const Icon = option.icon
          return (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.2, duration: 0.5 }}
            >
              <SelectionCard
                selected={selected === option.id}
                label={t(`${option.id}.label`)}
                icon={<Icon size={24} />}
                onSelect={() => handleSelect(option.id)}
              />
            </motion.div>
          )
        })}
      </div>
    </StepContainer>
  )
}
