"use client"

import * as React from "react"
import { Home, Book, Compass, User } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { id: "home", icon: Home, label: "Home" },
  { id: "library", icon: Book, label: "Library" },
  { id: "explore", icon: Compass, label: "Discover" },
  { id: "profile", icon: User, label: "Profile" },
] as const

export function BottomNav() {
  const [activeTab, setActiveTab] = React.useState("home")
  const navRef = React.useRef<HTMLElement>(null)
  const [indicatorStyle, setIndicatorStyle] = React.useState({ left: 0, opacity: 0 })

  const activeIndex = NAV_ITEMS.findIndex((item) => activeTab === item.id)

  React.useEffect(() => {
    const updateIndicatorPosition = () => {
      if (navRef.current && activeIndex >= 0) {
        const navRect = navRef.current.getBoundingClientRect()
        const buttons = navRef.current.querySelectorAll("button")
        const activeButton = buttons[activeIndex]

        if (activeButton) {
          const btnRect = activeButton.getBoundingClientRect()
          const btnCenterX = btnRect.left + btnRect.width / 2 - navRect.left
          const indicatorLeft = btnCenterX - 24 

          setIndicatorStyle({
            left: indicatorLeft,
            opacity: 1,
          })
        }
      }
    }

    updateIndicatorPosition()
    window.addEventListener("resize", updateIndicatorPosition)
    return () => window.removeEventListener("resize", updateIndicatorPosition)
  }, [activeIndex])

  return (
    <nav
      ref={navRef}
      className="relative flex h-20 w-full items-start justify-around border-t border-white/10 bg-black/70 px-4 pt-2 backdrop-blur-2xl"
    >
      <div
        className="pointer-events-none absolute top-0 h-[2px] w-12 bg-gradient-to-r from-transparent via-primary to-transparent blur-[1px] transition-all duration-300 ease-out"
        aria-hidden="true"
        style={{
          left: indicatorStyle.left,
          opacity: indicatorStyle.opacity,
        }}
      />

      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="group relative flex flex-1 flex-col items-center justify-center py-2"
          >
            <div className="relative mb-1">
              <item.icon
                className={cn(
                  "h-6 w-6 transition-colors duration-300",
                  isActive ? "text-primary" : "text-text-secondary group-hover:text-text-primary"
                )}
                strokeWidth={isActive ? 2.5 : 2}
              />
              {isActive && (
                <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-primary/30 blur-xl animate-pulse" />
              )}
            </div>

            <span
              className={cn(
                "text-[10px] font-medium tracking-wide transition-colors duration-300",
                isActive ? "text-primary" : "text-text-secondary group-hover:text-text-primary"
              )}
            >
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
