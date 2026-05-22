import * as React from "react"
import { cn } from "@/lib/utils"

type HeadingVariant = "display-lg" | "display-md" | "display-sm" | "h1" | "h2" | "h3" | "h4"

const variantStyles: Record<HeadingVariant, string> = {
  "display-lg": "font-display text-4xl font-bold tracking-tight leading-tight",
  "display-md": "font-display text-3xl font-bold tracking-tight leading-short",
  "display-sm": "font-display text-2xl font-semibold leading-short",
  h1: "font-display text-xl font-semibold leading-normal",
  h2: "font-display text-lg font-semibold leading-normal",
  h3: "font-display text-base font-semibold leading-normal",
  h4: "font-display text-sm font-semibold leading-normal",
}

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  variant?: HeadingVariant
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "div"
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, variant = "h1", as, ...props }, ref) => {
    const Component = (as || (variant.startsWith("display") ? "h1" : variant)) as React.ElementType

    return (
      <Component
        ref={ref}
        className={cn(variantStyles[variant], "text-white", className)}
        {...props}
      />
    )
  }
)
Heading.displayName = "Heading"

export { Heading }
