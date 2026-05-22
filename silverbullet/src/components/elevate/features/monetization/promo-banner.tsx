"use client"

import * as React from "react"
import { ChevronRight, LucideIcon, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Heading } from "@/components/elevate/ui/heading"
import { Text } from "@/components/elevate/ui/text"
import { Icon } from "@/components/elevate/ui/icon"

interface PromoBannerProps {
  title: string
  description: string
  ctaText?: string
  icon?: LucideIcon
  onClick?: () => void
  className?: string
}

const PromoBanner = React.forwardRef<HTMLDivElement, PromoBannerProps>(
  (
    {
      className,
      title,
      description,
      ctaText = "Get Started",
      icon: IconComponent = Sparkles,
      onClick,
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(
          "group relative w-full cursor-pointer overflow-hidden rounded-2xl p-0.5",
          className
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-primary opacity-100" />

        <div className="relative flex items-center justify-between rounded-2xl bg-black/90 px-5 py-4 backdrop-blur-sm transition-colors hover:bg-black/80">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/40 shadow-inner ring-1 ring-white/10">
              <Icon icon={IconComponent} className="text-primary" size={24} />
            </div>

            <div className="flex flex-col gap-0.5">
              <Heading variant="h4" className="text-white">
                {title}
              </Heading>
              <Text variant="caption" className="text-white/70">
                {description}
              </Text>
            </div>
          </div>

          <div className="flex items-center gap-2 text-primary">
            <span className="hidden text-xs font-medium uppercase tracking-wider sm:block">{ctaText}</span>
            <Icon
              icon={ChevronRight}
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>
      </motion.div>
    )
  }
)
PromoBanner.displayName = "PromoBanner"

export { PromoBanner }
