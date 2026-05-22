"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle } from "lucide-react"

interface SelectionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: boolean
  label: string
  icon?: React.ReactNode
  onSelect?: () => void
}

const SelectionCard = ({
  className,
  selected,
  label,
  icon,
  onSelect,
  ...props
}: SelectionCardProps) => {
  return (
    <div
      onClick={onSelect}
      className={cn(
        "group relative flex cursor-pointer items-center rounded-xl border p-4 transition-all duration-300",
        selected
          ? "bg-primary/10 border-primary/50 shadow-glow-primary"
          : "border-white/5 bg-glass/40 hover:border-white/10 hover:bg-glass/60",
        className
      )}
      {...props}
    >
      {icon && (
        <div className={cn("mr-4 text-white/40 transition-colors", selected && "text-primary")}>
          {icon}
        </div>
      )}
      <span
        className={cn(
          "flex-1 text-base font-medium transition-colors font-display",
          selected ? "text-white" : "text-white/70 group-hover:text-white"
        )}
      >
        {label}
      </span>
      <div className={cn("ml-4 transition-colors", selected ? "text-primary" : "text-white/20")}>
        {selected ? <CheckCircle2 size={24} className="fill-primary/10" /> : <Circle size={24} />}
      </div>
      {selected && (
        <div className="border-primary/20 animate-pulse pointer-events-none absolute inset-0 rounded-xl border" />
      )}
    </div>
  )
}

export { SelectionCard }
