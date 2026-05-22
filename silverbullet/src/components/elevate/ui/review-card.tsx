import * as React from "react"
import { cn } from "@/lib/utils"
import { Star } from "lucide-react"
import { Text } from "@/components/elevate/ui/text"

interface ReviewCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  role?: string
  rating?: number
  review: string
  avatarUrl?: string
}

const ReviewCard = ({
  className,
  name,
  role,
  rating = 5,
  review,
  ...props
}: ReviewCardProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface p-6 shadow-xl",
        className
      )}
      {...props}
    >
      <span className="text-primary/10 absolute right-6 top-4 font-serif text-6xl leading-none">
        &quot;
      </span>
      <div className="mb-4 flex gap-1 text-primary">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            fill={i < rating ? "currentColor" : "none"}
            className={i < rating ? "text-primary" : "text-white/20"}
          />
        ))}
      </div>
      <Text variant="body-md" className="relative z-10 mb-6 italic leading-relaxed text-white/90">
        &quot;{review}&quot;
      </Text>
      <div className="mt-auto flex items-center gap-3">
        <div className="bg-primary/20 border-primary/30 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold text-primary">
          {name.charAt(0)}
        </div>
        <div>
          <Text variant="body-sm" className="font-semibold text-white">
            {name}
          </Text>
          {role && (
            <Text variant="caption" className="text-white/50">
              {role}
            </Text>
          )}
        </div>
      </div>
    </div>
  )
}

export { ReviewCard }
