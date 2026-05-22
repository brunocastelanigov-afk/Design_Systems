import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

export interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number | "sm" | "md" | "lg" | "xl"
  variant?: "spinner" | "dots" | "pulse"
}

const sizeMap = {
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
}

const Loading = ({ className, size = "md", variant = "spinner", ...props }: LoadingProps) => {
  const pixelSize = typeof size === "number" ? size : sizeMap[size]

  if (variant === "dots") {
    return (
      <div className={cn("flex space-x-1", className)} {...props}>
        <div className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
        <div className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
        <div className="h-2 w-2 animate-bounce rounded-full bg-primary" />
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <div
        className={cn("animate-pulse rounded-md bg-white/10", className)}
        style={{ width: pixelSize, height: pixelSize }}
        {...props}
      />
    )
  }

  return (
    <div className={cn("flex items-center justify-center", className)} {...props}>
      <Loader2 className="animate-spin text-primary" size={pixelSize} />
    </div>
  )
}

export { Loading }
