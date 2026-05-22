import * as React from "react"
import { cn } from "@/lib/utils"

type TextVariant = "body-lg" | "body-md" | "body-sm" | "label" | "caption"

const variantStyles: Record<TextVariant, string> = {
  "body-lg": "font-body text-base font-normal leading-normal",
  "body-md": "font-body text-sm font-normal leading-relaxed",
  "body-sm": "font-body text-xs font-normal leading-relaxed",
  label: "font-body text-xs font-medium uppercase tracking-wider",
  caption: "font-body text-xs font-normal leading-relaxed text-white/60",
}

interface TextProps {
  variant?: TextVariant
  as?: "p" | "span" | "div" | "label"
  className?: string
  children?: React.ReactNode
}

const Text = React.forwardRef<HTMLElement, TextProps & React.HTMLAttributes<HTMLElement>>(
  ({ className, variant = "body-md", as: Component = "p", children, ...props }, ref) => {
    return (
      <Component
        // @ts-ignore
        ref={ref as any}
        className={cn(variantStyles[variant], "text-white/90", className)}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Text.displayName = "Text"

export { Text }
