"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { Search, X } from "lucide-react"

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void
  containerClassName?: string
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, onSearch, containerClassName, value, onChange, ...props }, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    React.useImperativeHandle(ref, () => inputRef.current!)

    const handleClear = () => {
      if (inputRef.current) {
        inputRef.current.value = ""
        const event = new Event("input", { bubbles: true })
        inputRef.current.dispatchEvent(event)
        onChange?.({ target: { value: "" } } as unknown as React.ChangeEvent<HTMLInputElement>)
      }
      onSearch?.("")
    }

    return (
      <div className={cn("group relative mx-auto w-full max-w-2xl", containerClassName)}>
        <div className="bg-primary/5 absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-focus-within:opacity-100" />
        <div className="relative flex items-center">
          <Search
            className="absolute left-4 h-5 w-5 text-white/40 transition-colors duration-300 group-focus-within:text-primary"
            strokeWidth={2}
          />
          <input
            ref={inputRef}
            type="text"
            className={cn(
              "h-14 w-full rounded-2xl border border-white/5 bg-glass pl-12 pr-12 text-base text-white backdrop-blur-md transition-all duration-300 placeholder:text-white/30",
              "hover:border-white/10 hover:bg-glass-hover",
              "focus-visible:border-white/20 focus-visible:bg-glass-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20",
              "shadow-sm",
              className
            )}
            onChange={(e) => {
              onChange?.(e)
              onSearch?.(e.target.value)
            }}
            value={value}
            {...props}
          />
          {value && String(value).length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-4 rounded-full p-1 text-white/40 transition-all hover:bg-glass-hover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    )
  }
)
SearchBar.displayName = "SearchBar"

export { SearchBar }
