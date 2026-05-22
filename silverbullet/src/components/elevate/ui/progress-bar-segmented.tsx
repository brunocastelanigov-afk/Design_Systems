import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressBarSegmentedProps extends React.HTMLAttributes<HTMLDivElement> {
  totalSteps: number
  currentStep: number
}

const ProgressBarSegmented = ({
  className,
  totalSteps,
  currentStep,
  ...props
}: ProgressBarSegmentedProps) => {
  return (
    <div className={cn("flex w-full gap-2", className)} {...props}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const stepNum = index + 1
        const isActive = stepNum <= currentStep

        return (
          <div
            key={index}
            className={cn(
              "h-1 flex-1 rounded-full transition-all duration-500",
              isActive ? "bg-primary" : "bg-white/30"
            )}
            role="progressbar"
            aria-valuenow={isActive ? 100 : 0}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        )
      })}
    </div>
  )
}

export { ProgressBarSegmented }
