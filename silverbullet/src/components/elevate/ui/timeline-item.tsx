import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import { Text } from "@/components/elevate/ui/text"

interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
  number: number
  title: string
  description?: string
  isCompleted?: boolean
  isLast?: boolean
}

const TimelineItem = ({
  className,
  number,
  title,
  description,
  isCompleted = true,
  isLast,
  ...props
}: TimelineItemProps) => {
  return (
    <div className={cn("relative flex gap-4", className)} {...props}>
      {!isLast && <div className="absolute bottom-[-16px] left-[15px] top-8 w-[2px] bg-white/10" />}
      <div
        className={cn(
          "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-black transition-colors duration-500",
          isCompleted
            ? "bg-primary/20 border-primary text-primary"
            : "border-white/20 bg-white/5 text-white/40"
        )}
      >
        {isCompleted ? (
          <Check size={16} strokeWidth={3} />
        ) : (
          <span className="text-xs font-bold">{number}</span>
        )}
      </div>
      <div className="pb-8">
        <Text
          variant="body-lg"
          className={cn("mb-1 font-semibold", isCompleted ? "text-white" : "text-white/50")}
        >
          {title}
        </Text>
        {description && <Text variant="caption">{description}</Text>}
      </div>
    </div>
  )
}

export { TimelineItem }
