"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react"

export type ToastType = "success" | "error" | "info" | "warning"

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: ToastType
  title?: string
  message: string
  onClose?: () => void
}

const typeStyles: Record<
  ToastType,
  { icon: React.ReactNode; borderColor: string; iconColor: string }
> = {
  success: {
    icon: <CheckCircle2 size={20} />,
    borderColor: "border-success/50",
    iconColor: "text-success",
  },
  error: {
    icon: <AlertCircle size={20} />,
    borderColor: "border-error/50",
    iconColor: "text-error",
  },
  warning: {
    icon: <AlertCircle size={20} />,
    borderColor: "border-warning/50",
    iconColor: "text-warning",
  },
  info: {
    icon: <Info size={20} />,
    borderColor: "border-primary/50",
    iconColor: "text-primary",
  },
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, type = "info", title, message, onClose, ...props }, ref) => {
    const style = typeStyles[type]

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "relative flex w-full max-w-sm animate-slide-up items-start gap-4 overflow-hidden rounded-xl border border-white/10 bg-surface/95 p-4 shadow-xl backdrop-blur-md transition-all",
          style.borderColor,
          className
        )}
        {...props}
      >
        <div className={cn("mt-0.5 shrink-0", style.iconColor)}>{style.icon}</div>

        <div className="grid flex-1 gap-1">
          {title && (
            <h5 className="text-sm font-medium leading-none tracking-tight text-white">{title}</h5>
          )}
          <p className="text-sm leading-relaxed text-white/80">{message}</p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close notification"
            className="absolute right-2 top-2 rounded-md p-1 text-white/50 opacity-0 transition-opacity hover:text-white focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group-hover:opacity-100"
          >
            <X size={16} />
          </button>
        )}

        <div
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/5 to-transparent opacity-10"
          )}
        />
      </div>
    )
  }
)
Toast.displayName = "Toast"

export { Toast }
