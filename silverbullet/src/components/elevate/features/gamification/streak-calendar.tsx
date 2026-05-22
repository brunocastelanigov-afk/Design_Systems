"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import { motion } from "framer-motion"

interface StreakCalendarProps extends React.HTMLAttributes<HTMLDivElement> {
  history: { date: Date; status: "completed" | "missed" | "future" | "today" }[]
}

export function StreakCalendar({ history, className, ...props }: StreakCalendarProps) {
  const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"]

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      <div className="mb-3 grid grid-cols-7 text-center">
        {weekDays.map((day, i) => (
          <span key={i} className="text-[10px] font-bold uppercase text-white/40">
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 justify-items-center gap-y-2">
        {history.map((day, i) => (
          <CalendarDay key={i} status={day.status} date={day.date} index={i} />
        ))}
      </div>
    </div>
  )
}

function CalendarDay({
  status,
  date,
  index,
}: {
  status: "completed" | "missed" | "future" | "today"
  date: Date
  index: number
}) {
  const isCompleted = status === "completed"
  const isToday = status === "today"
  const isMissed = status === "missed"

  return (
    <div className="group relative flex h-8 w-8 items-center justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: index * 0.05 }}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300",
          isCompleted &&
            "border-primary bg-primary text-black shadow-[0_0_10px_rgba(212,175,55,0.4)]",
          isToday && !isCompleted && "animate-pulse border-white/40 bg-white/10 text-white",
          isMissed && "border-white/5 bg-white/5 text-white/20",
          status === "future" && "border-transparent text-white/10"
        )}
      >
        {isCompleted ? (
          <Check className="h-4 w-4" strokeWidth={3} />
        ) : (
          <span className="text-xs font-medium">{date.getDate()}</span>
        )}
      </motion.div>
    </div>
  )
}
