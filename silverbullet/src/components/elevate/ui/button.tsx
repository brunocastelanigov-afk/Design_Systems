"use client"
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"
import { TRANSITIONS } from "@/styles/animations"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-display font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] border border-transparent",
        secondary:
          "bg-white/10 text-white border border-white/10 hover:bg-white/20 hover:border-white/20 backdrop-blur-md",
        ghost:
          "bg-transparent text-primary hover:bg-primary/10",
        icon:
          "rounded-full bg-surface-elevated text-primary border border-white/10 hover:bg-surface-elevated/80 shadow-sm",
        outline:
          "bg-transparent border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary",
        destructive:
          "bg-error/10 text-error border border-error/20 hover:bg-error/20 hover:border-error/30",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11 p-0 flex items-center justify-center",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
    compoundVariants: [
      {
        variant: "icon",
        className: "rounded-full aspect-square p-0",
      }
    ]
  }
)

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "ref" | "children">,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  children?: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading = false, leftIcon, rightIcon, children, ...props }, ref) => {
    return (
      <motion.button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        whileTap={{ scale: 0.96 }}
        whileHover={{ scale: 1.02, y: -1 }}
        transition={TRANSITIONS.spring}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : null}

        {!loading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span className="ml-2">{rightIcon}</span>}

        {variant === 'primary' && (
          <motion.div
            className="absolute inset-0 -z-10 rounded-lg bg-primary/20 blur-xl"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        )}
      </motion.button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
