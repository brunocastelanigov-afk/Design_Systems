"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"
import { Lock, LucideIcon } from "lucide-react"

interface BadgeCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  name: string
  description?: string
  icon: LucideIcon
  isUnlocked?: boolean
  progress?: number // 0 to 100
  unlockedDate?: Date
  unlockedLabel?: string
  lockedLabel?: string
}

export function BadgeCard({
  name,
  description,
  icon: Icon,
  isUnlocked = false,
  progress = 0,
  unlockedDate,
  unlockedLabel = "Unlocked on",
  lockedLabel = "Locked",
  className,
  ...props
}: BadgeCardProps) {
  return (
    <motion.div
      whileHover={isUnlocked ? { scale: 1.05, y: -5 } : {}}
      className={cn(
        "relative flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-300",
        isUnlocked
          ? "border-primary/20 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_4px_20px_-1px_rgba(0,0,0,0.2)]"
          : "border-white/5 bg-white/5 opacity-70 grayscale",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 text-3xl",
          isUnlocked
            ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            : "border-white/10 bg-white/5 text-white/20"
        )}
      >
        {isUnlocked ? (
          <Icon className="h-8 w-8 drop-shadow-[0_0_8px_currentColor]" />
        ) : (
          <Lock className="h-6 w-6" />
        )}
      </div>

      <h3 className={cn("mb-1 text-sm font-bold", isUnlocked ? "text-white" : "text-white/40")}>
        {name}
      </h3>

      {description && (
        <p className="line-clamp-2 max-w-[120px] text-[10px] leading-tight text-white/40">
          {description}
        </p>
      )}

      <div className="mt-3 w-full">
        {isUnlocked && unlockedDate ? (
          <span className="text-[10px] font-medium uppercase tracking-wide text-primary">
            {unlockedLabel}{" "}
            {unlockedDate.toLocaleDateString("en-US", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })}
          </span>
        ) : !isUnlocked && progress > 0 ? (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        ) : (
          <span className="text-[10px] font-medium uppercase tracking-wide text-white/20">
            {lockedLabel}
          </span>
        )}
      </div>
    </motion.div>
  )
}
