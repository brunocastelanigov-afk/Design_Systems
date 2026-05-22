"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  success?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  containerClassName?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type, label, error, success, leftIcon, rightIcon, containerClassName, ...props },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const [isFocused, setIsFocused] = React.useState(false)
    const [hasValue, setHasValue] = React.useState(false)

    const valueExists = (props.value !== undefined && props.value !== "") || hasValue
    const isPassword = type === "password"
    const uniqueId = React.useId()
    const id = props.id || uniqueId

    const handleTogglePassword = () => {
      setShowPassword(!showPassword)
    }

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true)
      props.onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      props.onBlur?.(e)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(e.target.value.length > 0)
      props.onChange?.(e)
    }

    const inputType = isPassword ? (showPassword ? "text" : "password") : type

    return (
      <div className={cn("flex w-full flex-col gap-1.5", containerClassName)}>
        <div className="group relative">
          {label && (
            <label
              htmlFor={id}
              className={cn(
                "absolute left-4 z-10 transition-all duration-300 pointer-events-none origin-[0]",
                isFocused || valueExists || props.value
                  ? "-top-2.5 left-3 text-xs bg-surface px-1 text-primary scale-90"
                  : "top-3 text-text-secondary text-sm",
                leftIcon && !isFocused && !valueExists && !props.value && "left-10"
              )}
            >
              {label}
            </label>
          )}

          {leftIcon && (
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary transition-colors duration-300 group-focus-within:text-primary">
              {leftIcon}
            </div>
          )}

          <input
            type={inputType}
            className={cn(
              "flex h-12 w-full rounded-xl border border-white/10 bg-glass px-4 pt-2 pb-2 text-sm text-text-primary transition-all duration-300 placeholder:text-transparent",
              "focus-visible:ring-1 focus-visible:ring-primary/50 focus-visible:border-primary/50 focus-visible:bg-white/10 focus-visible:outline-none focus-visible:shadow-glow-primary",
              "hover:border-white/20 hover:bg-glass-hover",
              "disabled:cursor-not-allowed disabled:opacity-50",
              leftIcon && "pl-10",
              (rightIcon || isPassword) && "pr-10",
              error &&
              "border-error focus-visible:ring-error focus-visible:border-error focus-visible:shadow-none",
              success &&
              "border-success focus-visible:ring-success focus-visible:border-success focus-visible:shadow-none",
              className
            )}
            id={id}
            ref={ref}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            placeholder={isFocused ? props.placeholder : ""}
            {...props}
          />

          {isPassword ? (
            <button
              type="button"
              onClick={handleTogglePassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-tertiary transition-colors hover:text-text-primary focus:outline-none focus-visible:text-primary"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          ) : rightIcon ? (
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              {rightIcon}
            </div>
          ) : null}
        </div>

        {error && (
          <motion.span
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-error ml-1 text-xs"
          >
            {error}
          </motion.span>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }
