import * as React from "react"
import { cn } from "@/lib/utils"
import { Text } from "@/components/elevate/ui/text"

interface StepIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  currentStep: number
  totalSteps: number
  label?: string
}

const StepIndicator = ({ className, currentStep, totalSteps, label = "Process Step", ...props }: StepIndicatorProps) => {
  return (
    <div className={cn("flex flex-col items-center", className)} {...props}>
      <Text variant="label" className="text-primary">
        {label}
      </Text>
      <Text variant="caption" className="font-medium text-white/40">
        Step {currentStep} of {totalSteps}
      </Text>
    </div>
  )
}

export { StepIndicator }
