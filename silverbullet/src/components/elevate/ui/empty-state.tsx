import * as React from "react"
import { cn } from "@/lib/utils"
import { FileQuestion } from "lucide-react"
import { Heading } from "./heading"
import { Text } from "./text"
import { Button } from "./button"

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}

const EmptyState = ({ className, icon, title, description, action, ...props }: EmptyStateProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center",
        className
      )}
      {...props}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
        {icon || <FileQuestion className="h-8 w-8 text-white/40" />}
      </div>

      <Heading variant="h3" className="mb-2 text-white">
        {title}
      </Heading>

      {description && (
        <Text variant="body-md" className="mb-6 max-w-xs text-secondary/60">
          {description}
        </Text>
      )}

      {action && (
        <Button onClick={action.onClick} variant="secondary">
          {action.label}
        </Button>
      )}
    </div>
  )
}

export { EmptyState }
