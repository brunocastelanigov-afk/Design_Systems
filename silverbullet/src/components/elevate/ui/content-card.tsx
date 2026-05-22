"use client"

import * as React from "react"
import Image from "next/image"
import { Lock, Play, Users, Heart } from "lucide-react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import { Heading } from "./heading"
import { Text } from "./text"
import { Icon } from "./icon"
import { Skeleton } from "./skeleton"

interface ContentCardProps extends HTMLMotionProps<"div"> {
  id?: string
  title: string
  subtitle?: string
  image: string
  duration?: string
  author?: string
  isLocked?: boolean
  isFavorite?: boolean
  usersCount?: number
  frequencyHz?: number
  variant?: "vertical" | "horizontal"
  priority?: boolean
  hideHeartOverlay?: boolean
  onPlay?: () => void
  onFavorite?: (id: string) => void
}

const ContentCard = React.memo(
  React.forwardRef<HTMLDivElement, ContentCardProps>(
    (
      {
        className,
        id,
        title,
        subtitle,
        image,
        duration,
        author,
        isLocked = false,
        isFavorite = false,
        usersCount,
        frequencyHz,
        variant = "vertical",
        priority = false,
        onPlay,
        onFavorite,
        ...props
      },
      ref
    ) => {
      const isVertical = variant === "vertical"
      const [imageLoaded, setImageLoaded] = React.useState(false)

      const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (onPlay) {
          e.stopPropagation()
          e.preventDefault()
          onPlay()
        }
        props.onClick?.(e)
      }

      const handleFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        e.preventDefault()
        if (onFavorite && id) {
          onFavorite(id)
        }
      }

      return (
        <motion.div
          ref={ref}
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          {...props}
          className={cn(
            "group relative cursor-pointer overflow-hidden rounded-xl bg-white/[0.08] p-2 ring-1 ring-white/15 transition-colors hover:bg-white/[0.12] hover:ring-white/25",
            isVertical ? "flex flex-col gap-3" : "flex flex-row items-center gap-4 pr-4",
            className
          )}
          onClick={handleClick}
        >
          <div
            className={cn(
              "relative shrink-0 overflow-hidden rounded-xl bg-neutral-900",
              isVertical ? "aspect-[4/3] w-full" : "aspect-square h-20 w-20"
            )}
          >
            {!imageLoaded && <Skeleton className="absolute inset-0" animation="shimmer" />}
            <Image
              src={image}
              alt={title}
              fill
              priority={priority}
              sizes={isVertical ? "(max-width: 768px) 280px, 320px" : "80px"}
              className={cn(
                "object-cover transition-all duration-500 group-hover:scale-110",
                !imageLoaded && "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
            />

            {isVertical && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
            )}

            <div className="absolute inset-0 flex flex-col justify-between p-3">
              <div className="flex w-full items-start justify-between">
                {isVertical && frequencyHz ? (
                  <div className="inline-flex w-fit rounded-full border border-white/10 bg-white/10 px-2.5 py-0.5 backdrop-blur-md">
                    <Text
                      variant="label"
                      className="text-[10px] font-semibold tracking-widest text-white"
                    >
                      {frequencyHz} Hz
                    </Text>
                  </div>
                ) : (
                  <div />
                )}

                <div className="flex justify-end gap-2">
                  {onFavorite && !props.hideHeartOverlay && (
                    <button
                      onClick={handleFavorite}
                      className={cn(
                        "rounded-full bg-black/40 p-1.5 backdrop-blur-md transition-all hover:scale-110",
                        isFavorite && "bg-primary/80"
                      )}
                      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    >
                      <Icon
                        icon={Heart}
                        size={12}
                        className={cn("text-white transition-colors", isFavorite && "fill-white")}
                      />
                    </button>
                  )}
                  {isLocked && (
                    <div className="rounded-full bg-black/40 p-1.5 backdrop-blur-md">
                      <Icon icon={Lock} size={12} className="text-white" />
                    </div>
                  )}
                </div>
              </div>

              {isVertical && (duration || usersCount) && (
                <div className="flex items-center gap-2 text-xs font-medium text-white/90">
                  {usersCount && (
                    <div className="flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 backdrop-blur-md">
                      <Icon icon={Users} size={10} />
                      <span>{(usersCount / 1000).toFixed(1)}k</span>
                    </div>
                  )}
                  {duration && (
                    <div className="rounded-full bg-black/40 px-2 py-0.5 backdrop-blur-md">
                      {duration}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
              <div className="rounded-full border border-white/30 bg-white/20 p-3 backdrop-blur-md">
                <Icon icon={Play} size={20} className="ml-1 fill-white text-white" />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <Heading
              variant={isVertical ? "h4" : "h4"}
              className="group-hover:text-primary-300 truncate transition-colors"
            >
              {title}
            </Heading>

            <div className="flex flex-col gap-0.5">
              {subtitle && (
                <Text variant="body-sm" className="line-clamp-1 text-white/60">
                  {subtitle}
                </Text>
              )}
              {author && (
                <Text variant="caption" className="text-white/40">
                  {author}
                </Text>
              )}
            </div>

            {!isVertical && (
              <div className="mt-1 flex items-center gap-3 text-xs text-white/40">
                {duration && <span>{duration}</span>}
                {usersCount && (
                  <span className="flex items-center gap-1">
                    <Icon icon={Users} size={10} />
                    {(usersCount / 1000).toFixed(1)}k
                  </span>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )
    }
  )
)
ContentCard.displayName = "ContentCard"

export { ContentCard }
