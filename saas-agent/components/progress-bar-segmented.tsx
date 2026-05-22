import { cn } from "@/src/lib/utils";

interface ProgressBarSegmentedProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

export function ProgressBarSegmented({ totalSteps, currentStep, className }: ProgressBarSegmentedProps) {
  return (
    <div className={cn("flex w-full gap-1.5", className)}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const stepNum = index + 1;
        const isActive = stepNum <= currentStep;

        return (
          <div
            key={index}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-all duration-500",
              isActive ? "bg-brand-500" : "bg-neutral-200"
            )}
            role="progressbar"
            aria-valuenow={isActive ? 100 : 0}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        );
      })}
    </div>
  );
}
