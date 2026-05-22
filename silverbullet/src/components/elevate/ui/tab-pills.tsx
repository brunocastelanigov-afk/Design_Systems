"use client"

import React, { useRef } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface TabPillItem {
  id: string
  label: string
}

interface TabPillsProps {
  tabs: TabPillItem[]
  activeTabId: string
  onTabChange: (id: string) => void
  className?: string
  layoutId?: string
}

export function TabPills({
  tabs,
  activeTabId,
  onTabChange,
  className,
  layoutId = "active-tab-pill",
}: TabPillsProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div className={cn("w-full overflow-hidden", className)}>
      <div
        ref={containerRef}
        className="no-scrollbar flex items-center gap-3 overflow-x-auto scroll-smooth px-4 py-2"
      >
        {tabs.map((tab) => {
          const isActive = activeTabId === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="group relative outline-none"
            >
              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  className="absolute inset-0 rounded-lg bg-white"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              <span
                className={cn(
                  "relative z-10 block whitespace-nowrap rounded-lg border px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "border-transparent text-black"
                    : "border-white/10 bg-white/5 text-text-secondary hover:bg-white/10 hover:text-text-primary"
                )}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
