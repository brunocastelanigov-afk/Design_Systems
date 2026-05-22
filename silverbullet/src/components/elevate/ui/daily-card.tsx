"use client"

import * as React from "react"
import Image from "next/image"
import { Play, Lock, Users } from "lucide-react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import { Heading } from "./heading"
import { Text } from "./text"
import { Icon } from "./icon"
import { Button } from "./button"
import { Skeleton } from "./skeleton"

interface DailyCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  date: string
  title: string
  author: string
  backgroundImage: string
  usersCount?: number
  isLocked?: boolean
  dailyLabel?: string
  listeningLabel?: string
  withLabel?: string
  playSessionLabel?: string
  onPlay?: () => void
}

const DailyCard = React.forwardRef<HTMLDivElement, DailyCardProps>(
  (
    {
      className,
      date,
      title,
      author,
      backgroundImage,
      usersCount,
      isLocked = false,
      dailyLabel = "DAILY",
      listeningLabel = "listening",
      withLabel = "with",
      playSessionLabel = "Play Session",
      onPlay,
      ...props
    },
    ref
  ) => {
    const [imageLoaded, setImageLoaded] = React.useState(false)

    return (
      <motion.div
        ref={ref}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "group relative aspect-[2.1/1] w-full overflow-hidden rounded-3xl sm:aspect-[2.5/1]",
          className
        )}
        {...props}
      >
        {!imageLoaded && <Skeleton className="absolute inset-0 rounded-3xl" animation="shimmer" />}

        {backgroundImage ? (
          <Image
            src={backgroundImage}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
            className={cn(
              "object-cover transition-transform duration-700 group-hover:scale-105",
              !imageLoaded && "opacity-0"
            )}
            priority
            onLoad={() => setImageLoaded(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-black to-black" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent opacity-60" />

        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 backdrop-blur-md">
              <Text variant="label" className="font-semibold tracking-widest text-white">
                {dailyLabel} {date}
              </Text>
            </div>
            {isLocked ? (
              <div className="rounded-full bg-black/40 p-2 backdrop-blur-md">
                <Icon icon={Lock} size={16} className="text-white" />
              </div>
            ) : usersCount ? (
              <div className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-md">
                <Icon icon={Users} size={14} className="text-white/80" />
                <Text variant="caption" className="font-medium text-white">
                  {(usersCount / 1000).toFixed(1)}k {listeningLabel}
                </Text>
              </div>
            ) : null}
          </div>

          <div className="flex max-w-lg flex-col gap-4">
            <div className="space-y-2">
              <Heading variant="display-sm" className="text-white sm:text-4xl shadow-sm">
                {title}
              </Heading>
              <Text variant="body-md" className="text-white/80">
                {withLabel} {author}
              </Text>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                className="group/btn rounded-full pl-6 pr-8"
                onClick={onPlay}
              >
                <Icon icon={Play} size={20} className="mr-2 fill-current" />
                {playSessionLabel}
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }
)
DailyCard.displayName = "DailyCard"

export { DailyCard }
